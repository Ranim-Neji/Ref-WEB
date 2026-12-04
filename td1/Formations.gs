/**
 * Formations.gs
 * Lecture publique du catalogue et gestion administrative des formations.
 */

function _validerFormation(d) {
  var erreurs = [];
  if (!nettoyerTexte(d.Titre)) erreurs.push('Titre obligatoire.');
  if (!nettoyerTexte(d.Description)) erreurs.push('Description obligatoire.');
  if (!nettoyerTexte(d.Categorie)) erreurs.push('Categorie obligatoire.');
  if (!nettoyerTexte(d.Duree)) erreurs.push('Duree obligatoire.');
  var prix = parseFloat(String(d.Prix).replace(',', '.'));
  if (isNaN(prix) || prix < 0) erreurs.push('Prix invalide.');
  var capacite = parseInt(d.Capacite, 10);
  if (isNaN(capacite) || capacite < 1) erreurs.push('Capacite invalide (entier >= 1).');
  var statut = nettoyerTexte(d.Statut) || STATUTS_FORMATION.BROUILLON;
  if ([STATUTS_FORMATION.PUBLIEE, STATUTS_FORMATION.BROUILLON, STATUTS_FORMATION.ARCHIVEE].indexOf(statut) === -1) {
    erreurs.push('Statut invalide.');
  }
  return { erreurs: erreurs, prix: prix, capacite: capacite, statut: statut };
}

function _formationDepuisObjet(d, idExistant) {
  var v = _validerFormation(d);
  if (v.erreurs.length) return { succes: false, erreurs: v.erreurs };
  return {
    succes: true,
    formation: {
      ID_Formation: idExistant || genererId('FRM'),
      Titre: nettoyerTexte(d.Titre),
      Description: nettoyerTexte(d.Description),
      Categorie: nettoyerTexte(d.Categorie),
      Duree: nettoyerTexte(d.Duree),
      Prix: v.prix,
      Date_Debut: nettoyerTexte(d.Date_Debut),
      Date_Fin: nettoyerTexte(d.Date_Fin),
      Capacite: v.capacite,
      Statut: v.statut
    }
  };
}

function _placesOccupees(idFormation) {
  var inscrits = lireObjets(ONGLETS.INSCRIPTIONS).filter(function (i) {
    return String(i.ID_Formation) === String(idFormation) &&
      i.Statut_Validation !== STATUTS_INSCRIPTION.REFUSEE;
  });
  return inscrits.length;
}

// ---------- API publique ----------

function listerFormationsPubliees() {
  try {
    var formations = lireObjets(ONGLETS.FORMATIONS).filter(function (f) {
      return String(f.Statut).trim() === STATUTS_FORMATION.PUBLIEE;
    });
    return formations.map(function (f) {
      var occupees = _placesOccupees(f.ID_Formation);
      return {
        ID_Formation: f.ID_Formation,
        Titre: f.Titre,
        Description: f.Description,
        Categorie: f.Categorie,
        Duree: f.Duree,
        Prix: f.Prix,
        Date_Debut: f.Date_Debut,
        Date_Fin: f.Date_Fin,
        Capacite: f.Capacite,
        placesRestantes: Math.max(0, parseInt(f.Capacite, 10) - occupees),
        complet: occupees >= parseInt(f.Capacite, 10)
      };
    });
  } catch (e) {
    journaliser('LECTURE_CATALOGUE', '', 'ECHEC', String(e), 'public');
    throw e;
  }
}

// ---------- API administrative ----------

function adminListerFormations(jeton) {
  exigerAdmin(jeton);
  var formations = lireObjets(ONGLETS.FORMATIONS).map(function (f) {
    f.inscrits = _placesOccupees(f.ID_Formation);
    return f;
  });
  return { succes: true, formations: formations };
}

function adminAjouterFormation(donnees, jeton) {
  exigerAdmin(jeton);
  var res = _formationDepuisObjet(donnees || {});
  if (!res.succes) {
    journaliser('FORMATION_AJOUT', '', 'ECHEC', res.erreurs.join(' | '), 'admin');
    return { succes: false, erreurs: res.erreurs };
  }
  if (trouverParId(ONGLETS.FORMATIONS, 'ID_Formation', res.formation.ID_Formation)) {
    return { succes: false, erreurs: ['Identifiant deja utilise.'] };
  }
  ajouterLigne(ONGLETS.FORMATIONS, res.formation);
  journaliser('FORMATION_AJOUT', res.formation.ID_Formation, 'SUCCES', res.formation.Titre, 'admin');
  return { succes: true, formation: res.formation };
}

function adminModifierFormation(idFormation, donnees, jeton) {
  exigerAdmin(jeton);
  var existante = trouverParId(ONGLETS.FORMATIONS, 'ID_Formation', idFormation);
  if (!existante) return { succes: false, erreurs: ['Formation introuvable.'] };
  var fusion = {};
  Object.keys(ENTETES.Formations).forEach(function (h) {
    fusion[h] = donnees && donnees[h] !== undefined ? donnees[h] : existante[h];
  });
  var res = _formationDepuisObjet(fusion, existante.ID_Formation);
  if (!res.succes) {
    journaliser('FORMATION_MODIF', idFormation, 'ECHEC', res.erreurs.join(' | '), 'admin');
    return { succes: false, erreurs: res.erreurs };
  }
  majLigne(ONGLETS.FORMATIONS, 'ID_Formation', idFormation, res.formation);
  journaliser('FORMATION_MODIF', idFormation, 'SUCCES', res.formation.Titre, 'admin');
  return { succes: true, formation: res.formation };
}

function adminSupprimerFormation(idFormation, jeton) {
  exigerAdmin(jeton);
  var nbInscrits = compterLignes(ONGLETS.INSCRIPTIONS, function (i) {
    return String(i.ID_Formation) === String(idFormation);
  });
  if (nbInscrits > 0) {
    journaliser('FORMATION_SUPPR', idFormation, 'REFUS', nbInscrits + ' inscriptions liees', 'admin');
    return {
      succes: false,
      erreurs: ['Impossible de supprimer : ' + nbInscrits + ' inscription(s) liee(s). Utilisez la desactivation (statut Archivee).']
    };
  }
  var ok = supprimerLigne(ONGLETS.FORMATIONS, 'ID_Formation', idFormation);
  journaliser('FORMATION_SUPPR', idFormation, ok ? 'SUCCES' : 'ECHEC', '', 'admin');
  return { succes: ok, message: ok ? 'Formation supprimee.' : 'Formation introuvable.' };
}

function adminDesactiverFormation(idFormation, jeton) {
  exigerAdmin(jeton);
  var ok = majLigne(ONGLETS.FORMATIONS, 'ID_Formation', idFormation, { Statut: STATUTS_FORMATION.ARCHIVEE });
  journaliser('FORMATION_DESACTIVE', idFormation, ok ? 'SUCCES' : 'ECHEC', '', 'admin');
  return { succes: ok, message: ok ? 'Formation archivee (desactivee).' : 'Formation introuvable.' };
}

// ---------- Test ----------

function testerLectureFormations() {
  var publiees = listerFormationsPubliees();
  var toutes = lireObjets(ONGLETS.FORMATIONS);
  console.log('=== testerLectureFormations ===');
  console.log('Total formations : ' + toutes.length);
  console.log('Formations publiees : ' + publiees.length);
  publiees.forEach(function (f) {
    console.log('- ' + f.ID_Formation + ' | ' + f.Titre + ' | ' + f.Statut);
  });
  return { total: toutes.length, publiees: publiees.length, liste: publiees };
}

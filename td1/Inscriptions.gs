/**
 * Inscriptions.gs
 * Enregistrement des demandes d'inscription et traitement administratif.
 */

function _validerDonneesInscription(d) {
  var erreurs = [];
  var nom = nettoyerTexte(d.Nom);
  var prenom = nettoyerTexte(d.Prenom);
  var telephone = nettoyerTexte(d.Telephone);
  var email = nettoyerTexte(d.Email).toLowerCase();
  if (!nom) erreurs.push('Nom obligatoire.');
  if (!prenom) erreurs.push('Prenom obligatoire.');
  if (!telephone) erreurs.push('Telephone obligatoire.');
  if (!emailValide(email)) erreurs.push('Adresse e-mail invalide.');
  if (nom.length > 100 || prenom.length > 100) erreurs.push('Nom ou prenom trop long.');
  return { erreurs: erreurs, nom: nom, prenom: prenom, telephone: telephone, email: email };
}

// ---------- API publique ----------

function enregistrerInscription(donnees) {
  var verrou = LockService.getScriptLock();
  try {
    verrou.waitLock(20000);
  } catch (e) {
    return { succes: false, code: 'VERROU', message: 'Serveur occupe, reessayez.' };
  }

  try {
    var d = donnees || {};
    var v = _validerDonneesInscription(d);
    if (v.erreurs.length) {
      return { succes: false, code: 'VALIDATION', erreurs: v.erreurs };
    }

    var formation = trouverParId(ONGLETS.FORMATIONS, 'ID_Formation', d.ID_Formation);
    if (!formation) {
      return { succes: false, code: 'FORMATION', message: 'Formation introuvable.' };
    }
    if (String(formation.Statut).trim() !== STATUTS_FORMATION.PUBLIEE) {
      return { succes: false, code: 'FORMATION', message: 'Cette formation n\'accepte pas d\'inscriptions.' };
    }

    var capacite = parseInt(formation.Capacite, 10);
    var places = capacite - _placesOccupeesFormation(d.ID_Formation);
    if (!isNaN(capacite) && places <= 0) {
      return { succes: false, code: 'COMPLET', message: 'Formation complete.' };
    }

    // Anti-doublon : meme email + meme formation deja en attente ou validee.
    var doublon = lireObjets(ONGLETS.INSCRIPTIONS).some(function (i) {
      return String(i.ID_Formation) === String(d.ID_Formation) &&
        String(i.Email).toLowerCase() === v.email &&
        (i.Statut_Validation === STATUTS_INSCRIPTION.EN_ATTENTE ||
         i.Statut_Validation === STATUTS_INSCRIPTION.VALIDEE);
    });
    if (doublon) {
      return { succes: false, code: 'DOUBLON', message: 'Une demande existe deja pour cet e-mail sur cette formation.' };
    }

    var idInscription = genererId('INS');
    ajouterLigne(ONGLETS.INSCRIPTIONS, {
      ID_Inscription: idInscription,
      ID_Formation: d.ID_Formation,
      Nom: v.nom,
      Prenom: v.prenom,
      Telephone: v.telephone,
      Email: v.email,
      Date_Inscription: maintenantIso(),
      Statut_Validation: STATUTS_INSCRIPTION.EN_ATTENTE,
      Date_Decision: '',
      Critere_Validation: ''
    });
    journaliser('INSCRIPTION', idInscription, 'SUCCES',
      v.email + ' -> ' + formation.Titre, 'public');

    return {
      succes: true,
      code: 'OK',
      idInscription: idInscription,
      message: 'Demande recue - En attente de validation.'
    };
  } catch (e) {
    journaliser('INSCRIPTION', '', 'ECHEC', String(e), 'public');
    return { succes: false, code: 'ERREUR', message: 'Erreur interne, reessayez plus tard.' };
  } finally {
    verrou.releaseLock();
  }
}

function _placesOccupeesFormation(idFormation) {
  return lireObjets(ONGLETS.INSCRIPTIONS).filter(function (i) {
    return String(i.ID_Formation) === String(idFormation) &&
      i.Statut_Validation !== STATUTS_INSCRIPTION.REFUSEE;
  }).length;
}

// ---------- API administrative ----------

function adminListerInscriptions(jeton, idFormation) {
  exigerAdmin(jeton);
  var inscrits = lireObjets(ONGLETS.INSCRIPTIONS);
  if (idFormation) {
    inscrits = inscrits.filter(function (i) {
      return String(i.ID_Formation) === String(idFormation);
    });
  }
  var formations = {};
  lireObjets(ONGLETS.FORMATIONS).forEach(function (f) { formations[f.ID_Formation] = f.Titre; });
  inscrits.forEach(function (i) { i.Titre_Formation = formations[i.ID_Formation] || '?'; });
  return { succes: true, inscriptions: inscrits };
}

function adminModifierInscription(idInscription, donnees, jeton) {
  exigerAdmin(jeton);
  var ins = trouverParId(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idInscription);
  if (!ins) return { succes: false, erreurs: ['Inscription introuvable.'] };
  var maj = {
    Nom: nettoyerTexte(donnees.Nom) || ins.Nom,
    Prenom: nettoyerTexte(donnees.Prenom) || ins.Prenom,
    Telephone: nettoyerTexte(donnees.Telephone) || ins.Telephone,
    Email: nettoyerTexte(donnees.Email).toLowerCase() || ins.Email
  };
  if (!emailValide(maj.Email)) return { succes: false, erreurs: ['E-mail invalide.'] };
  majLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idInscription, maj);
  journaliser('INSCRIPTION_MODIF', idInscription, 'SUCCES', maj.Email, 'admin');
  return { succes: true, inscription: maj };
}

function adminSupprimerInscription(idInscription, jeton) {
  exigerAdmin(jeton);
  var liee =
    lireObjets(ONGLETS.PRESENCES).some(function (p) { return String(p.ID_Inscription) === String(idInscription); }) ||
    lireObjets(ONGLETS.EVALUATIONS).some(function (ev) { return String(ev.ID_Inscription) === String(idInscription); }) ||
    lireObjets(ONGLETS.ATTESTATIONS).some(function (a) { return String(a.ID_Inscription) === String(idInscription); });
  if (liee) {
    journaliser('INSCRIPTION_SUPPR', idInscription, 'REFUS', 'Liens presence/evaluation/attestation', 'admin');
    return { succes: false, erreurs: ['Suppression impossible : presence, evaluation ou attestation liee.'] };
  }
  var ok = supprimerLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idInscription);
  journaliser('INSCRIPTION_SUPPR', idInscription, ok ? 'SUCCES' : 'ECHEC', '', 'admin');
  return { succes: ok, message: ok ? 'Inscription supprimee.' : 'Inscription introuvable.' };
}

function _appliquerDecision(idInscription, decision, critere, auteur) {
  var ins = trouverParId(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idInscription);
  if (!ins) return { succes: false, erreurs: ['Inscription introuvable.'] };
  if (decision !== STATUTS_INSCRIPTION.VALIDEE && decision !== STATUTS_INSCRIPTION.REFUSEE) {
    return { succes: false, erreurs: ['Decision invalide (Validée ou Refusée).'] };
  }
  var maj = {
    Statut_Validation: decision,
    Date_Decision: maintenantIso(),
    Critere_Validation: nettoyerTexte(critere).substring(0, 200)
  };
  majLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idInscription, maj);
  journaliser('INSCRIPTION_DECISION', idInscription, 'SUCCES',
    decision + ' par ' + auteur, auteur);
  // A la validation, preparer le jeton de participation du participant.
  if (decision === STATUTS_INSCRIPTION.VALIDEE) {
    genererJetonParticipant(idInscription);
  }
  return { succes: true, inscription: maj };
}

function adminValiderInscription(idInscription, critere, jeton) {
  exigerAdmin(jeton);
  return _appliquerDecision(idInscription, STATUTS_INSCRIPTION.VALIDEE, critere, 'admin');
}

function adminRefuserInscription(idInscription, critere, jeton) {
  exigerAdmin(jeton);
  return _appliquerDecision(idInscription, STATUTS_INSCRIPTION.REFUSEE, critere, 'admin');
}

// ---------- Test ----------

function testerEnregistrementInscription() {
  console.log('=== testerEnregistrementInscription ===');
  var idTest = null;
  try {
    var formations = listerFormationsPubliees();
    if (!formations.length) {
      console.log('Aucune formation publiee : test impossible.');
      return { succes: false, message: 'Aucune formation publiee.' };
    }
    var f = formations[0];
    var donnees = {
      ID_Formation: f.ID_Formation,
      Nom: 'TEST-NOM',
      Prenom: 'TEST-PRENOM',
      Telephone: '00000000',
      Email: 'test.inscription.' + Date.now() + '@example.com'
    };
    var res = enregistrerInscription(donnees);
    console.log('Resultat inscription : ' + JSON.stringify(res));
    if (res.succes) {
      idTest = res.idInscription;
      var ligne = trouverParId(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idTest);
      console.log('Ligne creee : statut=' + ligne.Statut_Validation +
        ' | formation=' + ligne.ID_Formation + ' | email=' + ligne.Email);
      // Nettoyage : retirer uniquement la donnee de test.
      supprimerLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idTest);
      console.log('Inscription de test supprimee.');
    }
    // Cas d'erreur : e-mail invalide.
    var res2 = enregistrerInscription({
      ID_Formation: f.ID_Formation, Nom: 'X', Prenom: 'Y',
      Telephone: '1', Email: 'pas-un-email'
    });
    console.log('Cas e-mail invalide : succes=' + res2.succes + ' code=' + res2.code);
    return { succes: res.succes, idTest: idTest, emailInvalideRejete: !res2.succes };
  } catch (e) {
    console.log('ECHEC test : ' + e);
    if (idTest) supprimerLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idTest);
    return { succes: false, erreur: String(e) };
  }
}

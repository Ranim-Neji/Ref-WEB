/**
 * Initialisation.gs
 * Infrastructure partagee (acces Sheets, journalisation, authentification)
 * et preparation de la base Google Sheets.
 */

var PROP_CLASSEUR_ID = 'CLASSEUR_ID';
var PROP_CODE_ADMIN = 'CODE_ADMIN';
var PROP_JETONS = 'JETONS_PARTICIPANTS';

var ONGLETS = {
  FORMATIONS: 'Formations',
  INSCRIPTIONS: 'Inscriptions',
  PRESENCES: 'Presences',
  EVALUATIONS: 'Evaluations',
  ATTESTATIONS: 'Attestations',
  NOTIFICATIONS: 'Notifications',
  LOGS: 'Logs'
};

var ENTETES = {
  Formations: ['ID_Formation', 'Titre', 'Description', 'Categorie', 'Duree', 'Prix', 'Date_Debut', 'Date_Fin', 'Capacite', 'Statut'],
  Inscriptions: ['ID_Inscription', 'ID_Formation', 'Nom', 'Prenom', 'Telephone', 'Email', 'Date_Inscription', 'Statut_Validation', 'Date_Decision', 'Critere_Validation'],
  Presences: ['ID_Presence', 'ID_Inscription', 'ID_Formation', 'Statut_Presence', 'Date_Pointage'],
  Evaluations: ['ID_Evaluation', 'ID_Inscription', 'ID_Formation', 'C1', 'C2', 'C3', 'C4', 'C5', 'Date_Evaluation'],
  Attestations: ['ID_Attestation', 'ID_Inscription', 'ID_Formation', 'Numero', 'Fichier_Drive_ID', 'URL_Fichier', 'Statut_Envoi', 'Date_Envoi', 'Erreur_Envoi'],
  Notifications: ['ID_Notification', 'ID_Inscription', 'Type', 'Destinataire', 'Statut_Envoi', 'Date_Tentative', 'Message_Erreur'],
  Logs: ['ID_Operation', 'Horodatage', 'Utilisateur', 'Action', 'Reference', 'Resultat', 'Message_Technique']
};

var STATUTS_INSCRIPTION = {
  EN_ATTENTE: 'En attente',
  VALIDEE: 'Validée',
  REFUSEE: 'Refusée'
};

var STATUTS_FORMATION = {
  PUBLIEE: 'Publiée',
  BROUILLON: 'Brouillon',
  ARCHIVEE: 'Archivée'
};

// ==================== Proprietes du script ====================

function getProp(nom) {
  return PropertiesService.getScriptProperties().getProperty(nom) || '';
}

function setProp(nom, valeur) {
  PropertiesService.getScriptProperties().setProperty(nom, String(valeur));
}

// ==================== Acces au classeur ====================

var TD1_INIT_EN_COURS = false;

/**
 * Auto-initialisation : garantit une seule fois que le classeur,
 * les proprietes et les donnees de test sont prets.
 */
function assurerConfigurationTD1() {
  if (TD1_INIT_EN_COURS || getProp('TD1_INIT_OK') === '1') return;
  TD1_INIT_EN_COURS = true;
  try {
    if (!getProp(PROP_CLASSEUR_ID)) {
      setProp(PROP_CLASSEUR_ID, '1OUn9pUI4M9bXyjX5Scf95z3ci-3wy7larmm3w2iGzzQ');
    }
    if (!getProp(PROP_CODE_ADMIN)) {
      setProp(PROP_CODE_ADMIN, 'admin2026');
    }
    var classeur = obtenirClasseur();
    var manquants = Object.keys(ENTETES).filter(function (n) {
      return !classeur.getSheetByName(n);
    });
    if (manquants.length > 0) {
      initialiserBaseDonnees();
    }
    if (lireObjets(ONGLETS.FORMATIONS).length === 0) {
      peuplerFormationsTest();
    }
    setProp('TD1_INIT_OK', '1');
  } finally {
    TD1_INIT_EN_COURS = false;
  }
}

function obtenirClasseur() {
  assurerConfigurationTD1();
  var id = getProp(PROP_CLASSEUR_ID);
  if (!id) {
    throw new Error('Propriete CLASSEUR_ID absente : renseignez l\'ID du Google Sheets dans les proprietes du script.');
  }
  return SpreadsheetApp.openById(id);
}

function getOnglet(nom) {
  var feuille = obtenirClasseur().getSheetByName(nom);
  if (!feuille) {
    throw new Error('Onglet absent : "' + nom + '". Executez initialiserBaseDonnees() d\'abord.');
  }
  return feuille;
}

// ==================== Lecture / ecriture generique ====================

function lireTableau(nomOnglet) {
  var feuille = getOnglet(nomOnglet);
  var donnees = feuille.getDataRange().getValues();
  if (donnees.length === 0) return { entetes: [], lignes: [] };
  var entetes = donnees[0].map(function (h) { return String(h).trim(); });
  var lignes = donnees.slice(1).map(function (r) {
    var o = {};
    entetes.forEach(function (h, i) { o[h] = r[i]; });
    return o;
  });
  return { entetes: entetes, lignes: lignes };
}

function lireObjets(nomOnglet) {
  return lireTableau(nomOnglet).lignes;
}

function indexColonne(entetes, nomColonne) {
  for (var i = 0; i < entetes.length; i++) {
    if (entetes[i] === nomColonne) return i;
  }
  return -1;
}

function ajouterLigne(nomOnglet, objet) {
  var t = lireTableau(nomOnglet);
  var ligne = t.entetes.map(function (h) {
    var v = objet[h];
    return v === undefined || v === null ? '' : v;
  });
  getOnglet(nomOnglet).appendRow(ligne);
}

function majLigne(nomOnglet, champId, idValeur, objet) {
  var feuille = getOnglet(nomOnglet);
  var t = lireTableau(nomOnglet);
  var colId = indexColonne(t.entetes, champId);
  if (colId === -1) throw new Error('Colonne introuvable : ' + champId + ' dans ' + nomOnglet);
  for (var i = 0; i < t.lignes.length; i++) {
    if (String(t.lignes[i][champId]) === String(idValeur)) {
      var ligne = t.entetes.map(function (h) {
        if (objet[h] !== undefined) return objet[h];
        return t.lignes[i][h];
      });
      feuille.getRange(i + 2, 1, 1, t.entetes.length).setValues([ligne]);
      return true;
    }
  }
  return false;
}

function supprimerLigne(nomOnglet, champId, idValeur) {
  var feuille = getOnglet(nomOnglet);
  var t = lireTableau(nomOnglet);
  var colId = indexColonne(t.entetes, champId);
  for (var i = 0; i < t.lignes.length; i++) {
    if (String(t.lignes[i][champId]) === String(idValeur)) {
      feuille.deleteRow(i + 2);
      return true;
    }
  }
  return false;
}

function trouverParId(nomOnglet, champId, idValeur) {
  var lignes = lireObjets(nomOnglet);
  for (var i = 0; i < lignes.length; i++) {
    if (String(lignes[i][champId]) === String(idValeur)) return lignes[i];
  }
  return null;
}

function compterLignes(nomOnglet, filtre) {
  var lignes = lireObjets(nomOnglet);
  if (!filtre) return lignes.length;
  return lignes.filter(filtre).length;
}

// ==================== Utilitaires ====================

function genererId(prefixe) {
  return prefixe + '-' + Utilities.getUuid();
}

function maintenantIso() {
  return new Date().toISOString();
}

function nettoyerTexte(v) {
  return String(v === undefined || v === null ? '' : v).replace(/\s+/g, ' ').trim();
}

function emailValide(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

function sha256(texte) {
  var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(texte), Utilities.Charset.UTF_8);
  return digest.map(function (b) {
    var v = (b < 0 ? b + 256 : b).toString(16);
    return v.length < 2 ? '0' + v : v;
  }).join('');
}

// ==================== Journalisation (Logs) ====================

function journaliser(action, reference, resultat, messageTechnique, utilisateur) {
  try {
    ajouterLigne(ONGLETS.LOGS, {
      ID_Operation: genererId('LOG'),
      Horodatage: maintenantIso(),
      Utilisateur: utilisateur || 'systeme',
      Action: action,
      Reference: reference || '',
      Resultat: resultat || '',
      Message_Technique: messageTechnique || ''
    });
  } catch (e) {
    // La journalisation ne doit jamais faire echouer l'operation metier.
    console.error('journaliser a echoue : ' + e);
  }
}

// ==================== Authentification administrateur ====================

function adminConnecter(code) {
  var attendu = getProp(PROP_CODE_ADMIN);
  if (!attendu) {
    journaliser('ADMIN_CONNEXION', '', 'ECHEC', 'CODE_ADMIN non configure', 'visiteur');
    return { succes: false, erreur: 'Authentification administrateur non configuree.' };
  }
  if (String(code || '').trim() !== String(attendu)) {
    journaliser('ADMIN_CONNEXION', '', 'ECHEC', 'Code incorrect', 'visiteur');
    return { succes: false, erreur: 'Code administrateur incorrect.' };
  }
  var jeton = Utilities.getUuid();
  CacheService.getScriptCache().put('ADMIN_' + jeton, '1', 21600);
  journaliser('ADMIN_CONNEXION', '', 'SUCCES', 'Session admin ouverte', 'admin');
  return { succes: true, jeton: jeton };
}

function verifierAdmin(jeton) {
  if (!jeton) return false;
  try {
    return CacheService.getScriptCache().get('ADMIN_' + String(jeton)) === '1';
  } catch (e) {
    return false;
  }
}

function exigerAdmin(jeton) {
  if (!verifierAdmin(jeton)) {
    var err = new Error('Acces refuse : jeton administrateur invalide ou expire.');
    err.codeAcces = 'NON_AUTORISE';
    throw err;
  }
}

function adminDeconnecter(jeton) {
  if (jeton) CacheService.getScriptCache().remove('ADMIN_' + String(jeton));
  return { succes: true };
}

// ==================== Jetons participants (pointage / evaluation) ====================

function _lireJetons() {
  try {
    return JSON.parse(getProp(PROP_JETONS) || '{}');
  } catch (e) {
    return {};
  }
}

function _ecrireJetons(map) {
  setProp(PROP_JETONS, JSON.stringify(map));
}

function genererJetonParticipant(idInscription) {
  var ins = trouverParId(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idInscription);
  if (!ins) return { succes: false, erreur: 'Inscription introuvable.' };
  var jeton = Utilities.getUuid().replace(/-/g, '').substring(0, 16);
  var map = _lireJetons();
  // Invalider les jetons precedents de cette inscription.
  Object.keys(map).forEach(function (h) {
    if (map[h] && map[h].idInscription === idInscription) delete map[h];
  });
  map[sha256(jeton)] = {
    jeton: jeton,
    idInscription: idInscription,
    idFormation: ins.ID_Formation,
    email: String(ins.Email || '').toLowerCase()
  };
  _ecrireJetons(map);
  journaliser('JETON_PARTICIPANT', idInscription, 'SUCCES', 'Jeton regenere', 'admin');
  return { succes: true, jeton: jeton, email: ins.Email, idFormation: ins.ID_Formation };
}

function verifierJetonParticipant(email, jeton) {
  if (!jeton) return null;
  var map = _lireJetons();
  var entree = map[sha256(jeton)];
  if (!entree) return null;
  var emailNorm = String(email || '').trim().toLowerCase();
  if (emailNorm && entree.email && emailNorm !== entree.email) return null;
  return entree;
}

function adminRegenererJetonParticipant(idInscription, jetonAdmin) {
  exigerAdmin(jetonAdmin);
  return genererJetonParticipant(idInscription);
}

// ==================== Initialisation de la base ====================

function initialiserBaseDonnees() {
  var classeur = obtenirClasseur();
  var crees = [];
  var existants = [];

  Object.keys(ENTETES).forEach(function (nom) {
    var attendu = ENTETES[nom];
    var feuille = classeur.getSheetByName(nom);
    if (!feuille) {
      feuille = classeur.insertSheet(nom);
      feuille.getRange(1, 1, 1, attendu.length).setValues([attendu]);
      feuille.setFrozenRows(1);
      crees.push(nom);
      return;
    }
    // Onglet existant : controler les en-tetes exacts, ne rien modifier sinon.
    var dernieres = Math.max(feuille.getLastColumn(), attendu.length);
    var entetesReelles = feuille.getRange(1, 1, 1, dernieres).getValues()[0]
      .map(function (h) { return String(h).trim(); });
    while (entetesReelles.length && entetesReelles[entetesReelles.length - 1] === '') {
      entetesReelles.pop();
    }
    if (entetesReelles.length !== attendu.length ||
        entetesReelles.some(function (h, i) { return h !== attendu[i]; })) {
      throw new Error('Schema incompatible sur l\'onglet "' + nom +
        '". Attendu : ' + attendu.join(', ') +
        ' — trouve : ' + entetesReelles.join(', '));
    }
    existants.push(nom);
  });

  journaliser('INITIALISATION', '', 'SUCCES',
    'Onglets crees : ' + (crees.join(', ') || 'aucun') +
    ' | deja presents : ' + (existants.join(', ') || 'aucun'), 'systeme');

  return {
    succes: true,
    ongletsCrees: crees,
    ongletsExistants: existants,
    message: 'Base prete : ' + (existants.length + crees.length) + ' onglets verifies.'
  };
}

function peuplerFormationsTest() {
  var formations = [
    { Titre: 'Marketing Digital Fondamentaux', Description: 'Decouvrez les bases du marketing digital : SEO, reseaux sociaux, email marketing et analytics.', Categorie: 'Marketing', Duree: '3 jours', Prix: 450, Date_Debut: '2027-01-15', Date_Fin: '2027-01-17', Capacite: 20, Statut: 'Publiée' },
    { Titre: 'Developpement Web React', Description: 'Creez des applications web modernes avec React, JavaScript et les bonnes pratiques.', Categorie: 'Informatique', Duree: '5 jours', Prix: 800, Date_Debut: '2027-02-02', Date_Fin: '2027-02-06', Capacite: 15, Statut: 'Publiée' },
    { Titre: 'Gestion de Projet Agile', Description: 'Maitrisez Scrum et les methodes agiles pour piloter vos projets efficiently.', Categorie: 'Management', Duree: '2 jours', Prix: 350, Date_Debut: '2027-02-16', Date_Fin: '2027-02-17', Capacite: 25, Statut: 'Publiée' },
    { Titre: 'Data Analysis avec Python', Description: 'Analysez vos donnees avec Python, Pandas et les outils de visualisation.', Categorie: 'Informatique', Duree: '4 jours', Prix: 650, Date_Debut: '2027-03-01', Date_Fin: '2027-03-04', Capacite: 18, Statut: 'Publiée' },
    { Titre: 'Comptabilite pour debutants', Description: 'Les bases comptables pour les petites entreprises et auto-entrepreneurs.', Categorie: 'Finance', Duree: '2 jours', Prix: 300, Date_Debut: '2027-03-10', Date_Fin: '2027-03-11', Capacite: 30, Statut: 'Brouillon' }
  ];
  var ajoutes = 0;
  formations.forEach(function (d) {
    var existe = lireObjets(ONGLETS.FORMATIONS).some(function (f) {
      return String(f.Titre) === String(d.Titre);
    });
    if (!existe) {
      d.ID_Formation = genererId('FRM');
      ajouterLigne(ONGLETS.FORMATIONS, d);
      ajoutes++;
    }
  });
  return { ajoutes: ajoutes, total: lireObjets(ONGLETS.FORMATIONS).length };
}

function testerInitialisation() {
  var resultat = { succes: true, details: {}, avertissements: [] };
  try {
    var classeur = obtenirClasseur();
    resultat.details.classeur = classeur.getName();
    resultat.details.id = classeur.getId();
  } catch (e) {
    resultat.succes = false;
    resultat.details.classeur = 'INACCESSIBLE : ' + e.message;
  }

  if (getProp(PROP_CLASSEUR_ID) === '') {
    resultat.succes = false;
    resultat.avertissements.push('CLASSEUR_ID non renseignee.');
  }
  if (getProp(PROP_CODE_ADMIN) === '') {
    resultat.avertissements.push('CODE_ADMIN non renseignee : l\'administration sera inaccessible.');
  }

  Object.keys(ENTETES).forEach(function (nom) {
    try {
      var t = lireTableau(nom);
      var attendus = ENTETES[nom];
      var ok = t.entetes.length === attendus.length &&
        attendus.every(function (h, i) { return t.entetes[i] === h; });
      resultat.details[nom] = {
        present: true,
        lignes: t.lignes.length,
        entetesOK: ok
      };
      if (!ok) resultat.succes = false;
    } catch (e) {
      resultat.details[nom] = { present: false, erreur: e.message };
      resultat.succes = false;
    }
  });

  console.log('=== testerInitialisation ===');
  console.log(JSON.stringify(resultat, null, 2));
  return resultat;
}

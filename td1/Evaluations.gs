/**
 * Evaluations.gs
 * Depot des evaluations (5 criteres, notes 1 a 5) et statistiques admin.
 */

var CRITERES_EVAL = ['C1', 'C2', 'C3', 'C4', 'C5'];
var CRITERES_LABELS = ['C1', 'C2', 'C3', 'C4', 'C5'];

function _presencePourInscription(idInscription) {
  return lireObjets(ONGLETS.PRESENCES).filter(function (p) {
    return String(p.ID_Inscription) === String(idInscription);
  })[0] || null;
}

function _evaluationPourInscription(idInscription) {
  return lireObjets(ONGLETS.EVALUATIONS).filter(function (e) {
    return String(e.ID_Inscription) === String(idInscription);
  })[0] || null;
}

function _notesValides(notes) {
  if (!notes || typeof notes !== 'object') return null;
  var propres = {};
  for (var i = 0; i < CRITERES_EVAL.length; i++) {
    var c = CRITERES_EVAL[i];
    var n = parseInt(notes[c], 10);
    if (isNaN(n) || n < 1 || n > 5) return null;
    propres[c] = n;
  }
  return propres;
}

// ---------- API participant ----------

function soumettreEvaluation(email, jeton, notes) {
  var verrou = LockService.getScriptLock();
  try { verrou.waitLock(20000); } catch (e) {
    return { succes: false, code: 'VERROU', message: 'Serveur occupe, reessayez.' };
  }
  try {
    var entree = verifierJetonParticipant(email, jeton);
    if (!entree) {
      journaliser('EVALUATION', '', 'REFUS', 'Jeton invalide', 'participant');
      return { succes: false, code: 'JETON_INVALIDE', message: 'Code d\'acces invalide.' };
    }
    var ins = trouverParId(ONGLETS.INSCRIPTIONS, 'ID_Inscription', entree.idInscription);
    if (!ins) return { succes: false, code: 'INSCRIPTION', message: 'Inscription introuvable.' };
    if (ins.Statut_Validation !== STATUTS_INSCRIPTION.VALIDEE) {
      return { succes: false, code: 'NON_VALIDE', message: 'Votre inscription n\'est pas validee.' };
    }
    var presence = _presencePourInscription(ins.ID_Inscription);
    if (!presence) {
      return { succes: false, code: 'ABSENT', message: 'Vous devez d\'abord enregistrer votre presence.' };
    }
    var existante = _evaluationPourInscription(ins.ID_Inscription);
    if (existante) {
      return { succes: false, code: 'DEJA_EVALUE', message: 'Votre evaluation a deja ete enregistree.' };
    }
    var n = _notesValides(notes);
    if (!n) {
      return { succes: false, code: 'NOTES', message: 'Chaque critere doit etre note de 1 a 5.' };
    }
    var objet = {
      ID_Evaluation: genererId('EVA'),
      ID_Inscription: ins.ID_Inscription,
      ID_Formation: ins.ID_Formation,
      C1: n.C1, C2: n.C2, C3: n.C3, C4: n.C4, C5: n.C5,
      Date_Evaluation: maintenantIso()
    };
    ajouterLigne(ONGLETS.EVALUATIONS, objet);
    journaliser('EVALUATION', ins.ID_Inscription, 'SUCCES', ins.ID_Formation, 'participant');
    return { succes: true, code: 'OK', message: 'Merci ! Votre evaluation a ete enregistree.' };
  } catch (e) {
    journaliser('EVALUATION', '', 'ECHEC', String(e), 'participant');
    return { succes: false, code: 'ERREUR', message: 'Erreur interne, reessayez.' };
  } finally {
    verrou.releaseLock();
  }
}

// ---------- API administrative ----------

function adminStatsEvaluations(jeton, idFormation) {
  exigerAdmin(jeton);
  var evaluations = lireObjets(ONGLETS.EVALUATIONS).filter(function (e) {
    return String(e.ID_Formation) === String(idFormation);
  });
  var nb = evaluations.length;
  var moyennes = {};
  CRITERES_EVAL.forEach(function (c) {
    if (!nb) { moyennes[c] = 0; return; }
    var somme = evaluations.reduce(function (acc, e) {
      return acc + (parseFloat(e[c]) || 0);
    }, 0);
    moyennes[c] = Math.round((somme / nb) * 100) / 100;
  });
  return {
    succes: true,
    formation: idFormation,
    nombreReponses: nb,
    moyennes: moyennes
  };
}

// ---------- Test ----------

function testerEvaluations() {
  console.log('=== testerEvaluations ===');
  var res = { notesFaibles: null, doublon: null, absent: null, stats: null };
  try {
    var formations = listerFormationsPourTest();
    if (!formations.length) return { succes: false, message: 'Aucune formation.' };
    var idF = formations[0].ID_Formation;
    var emailTest = 'eval.test.' + Date.now() + '@example.com';
    var ins = enregistrerInscription({
      ID_Formation: idF, Nom: 'TEST', Prenom: 'EVAL',
      Telephone: '0', Email: emailTest
    });
    if (!ins.succes) return { succes: false, message: 'Inscription test impossible.' };
    var idIns = ins.idInscription;
    try {
      _appliquerDecision(idIns, STATUTS_INSCRIPTION.VALIDEE, 'test eval', 'systeme-test');
      var jeton = genererJetonParticipant(idIns).jeton;
      // Cas absent : pas de presence -> refus.
      res.absent = soumettreEvaluation(emailTest, jeton, { C1: 5, C2: 5, C3: 5, C4: 5, C5: 5 });
      console.log('Cas absent : code=' + res.absent.code);
      // Pointer la presence.
      pointerPresence(emailTest, jeton);
      // Cas notes faibles (toutes a 1) -> accepte.
      res.notesFaibles = soumettreEvaluation(emailTest, jeton, { C1: 1, C2: 1, C3: 1, C4: 1, C5: 1 });
      console.log('Cas notes faibles : succes=' + res.notesFaibles.succes);
      // Cas doublon.
      res.doublon = soumettreEvaluation(emailTest, jeton, { C1: 3, C2: 3, C3: 3, C4: 3, C5: 3 });
      console.log('Cas doublon : code=' + res.doublon.code);
      // Stats.
      var codeAdmin = getProp(PROP_CODE_ADMIN);
      var jetonAdmin = codeAdmin ? adminConnecter(codeAdmin).jeton : null;
      if (jetonAdmin) res.stats = adminStatsEvaluations(jetonAdmin, idF);
      return res;
    } finally {
      supprimerLigne(ONGLETS.EVALUATIONS, 'ID_Inscription', idIns);
      supprimerLigne(ONGLETS.PRESENCES, 'ID_Inscription', idIns);
      supprimerLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idIns);
      var map = _lireJetons();
      Object.keys(map).forEach(function (h) { if (map[h] && map[h].idInscription === idIns) delete map[h]; });
      _ecrireJetons(map);
      console.log('Donnees de test nettoyees.');
    }
  } catch (e) {
    console.log('ECHEC testerEvaluations : ' + e);
    res.erreur = String(e);
    return res;
  }
}

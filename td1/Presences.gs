/**
 * Presences.gs
 * Pointage des participants valides et consultation administrative.
 */

function _statutPresencePour(idInscription) {
  var p = lireObjets(ONGLETS.PRESENCES).filter(function (x) {
    return String(x.ID_Inscription) === String(idInscription);
  })[0];
  return p || null;
}

// ---------- API participant ----------

function pointerPresence(email, jeton) {
  var verrou = LockService.getScriptLock();
  try { verrou.waitLock(20000); } catch (e) {
    return { succes: false, code: 'VERROU', message: 'Serveur occupe, reessayez.' };
  }
  try {
    var entree = verifierJetonParticipant(email, jeton);
    if (!entree) {
      journaliser('PRESENCE', '', 'REFUS', 'Jeton invalide', 'participant');
      return { succes: false, code: 'JETON_INVALIDE', message: 'Code d\'acces invalide.' };
    }
    var ins = trouverParId(ONGLETS.INSCRIPTIONS, 'ID_Inscription', entree.idInscription);
    if (!ins) {
      return { succes: false, code: 'INSCRIPTION', message: 'Inscription introuvable.' };
    }
    if (ins.Statut_Validation !== STATUTS_INSCRIPTION.VALIDEE) {
      journaliser('PRESENCE', ins.ID_Inscription, 'REFUS', 'Statut=' + ins.Statut_Validation, 'participant');
      return { succes: false, code: 'NON_VALIDE', message: 'Votre inscription n\'est pas validee.' };
    }
    // L'inscription doit appartenir a la formation du jeton.
    if (String(ins.ID_Formation) !== String(entree.idFormation)) {
      return { succes: false, code: 'INCOHERENCE', message: 'Incoherence de formation.' };
    }
    var existante = _statutPresencePour(ins.ID_Inscription);
    if (existante) {
      return {
        succes: false, code: 'DEJA_PRESENT',
        message: 'Presence deja enregistree le ' + existante.Date_Pointage + '.',
        datePointage: existante.Date_Pointage
      };
    }
    ajouterLigne(ONGLETS.PRESENCES, {
      ID_Presence: genererId('PRE'),
      ID_Inscription: ins.ID_Inscription,
      ID_Formation: ins.ID_Formation,
      Statut_Presence: 'Présent',
      Date_Pointage: maintenantIso()
    });
    journaliser('PRESENCE', ins.ID_Inscription, 'SUCCES',
      'Pointage ' + ins.ID_Formation, 'participant');
    var formation = trouverParId(ONGLETS.FORMATIONS, 'ID_Formation', ins.ID_Formation);
    return {
      succes: true, code: 'OK',
      formation: formation ? formation.Titre : ins.ID_Formation,
      message: 'Presence enregistree. Merci !',
      datePointage: maintenantIso()
    };
  } catch (e) {
    journaliser('PRESENCE', '', 'ECHEC', String(e), 'participant');
    return { succes: false, code: 'ERREUR', message: 'Erreur interne, reessayez.' };
  } finally {
    verrou.releaseLock();
  }
}

// ---------- API administrative ----------

function adminListerPresences(jeton, idFormation) {
  exigerAdmin(jeton);
  var presences = lireObjets(ONGLETS.PRESENCES);
  var inscrits = {};
  lireObjets(ONGLETS.INSCRIPTIONS).forEach(function (i) { inscrits[i.ID_Inscription] = i; });
  var result = presences
    .filter(function (p) { return !idFormation || String(p.ID_Formation) === String(idFormation); })
    .map(function (p) {
      var ins = inscrits[p.ID_Inscription] || {};
      return {
        ID_Presence: p.ID_Presence,
        ID_Inscription: p.ID_Inscription,
        ID_Formation: p.ID_Formation,
        Nom: ins.Nom || '', Prenom: ins.Prenom || '', Email: ins.Email || '',
        Statut_Presence: p.Statut_Presence,
        Date_Pointage: p.Date_Pointage
      };
    });
  return { succes: true, presences: result };
}

// ---------- Test ----------

function testerPointage() {
  console.log('=== testerPointage ===');
  var res = { casAutorise: null, casNonAutorise: null, casDoublon: null };
  try {
    var formations = listerFormationsPourTest();
    if (!formations.length) { console.log('Aucune formation.'); return { succes: false }; }
    var idF = formations[0].ID_Formation;
    // Cas non autorise : jeton bidon.
    res.casNonAutorise = pointerPresence('inconnu@example.com', 'mauvais-jeton');
    console.log('Cas non autorise : code=' + res.casNonAutorise.code);

    // Creer une inscription validee de test.
    var emailTest = 'presence.test.' + Date.now() + '@example.com';
    var ins = enregistrerInscription({
      ID_Formation: idF, Nom: 'TEST', Prenom: 'PRE',
      Telephone: '0', Email: emailTest
    });
    if (!ins.succes) { console.log('Inscription test impossible.'); return res; }
    var idIns = ins.idInscription;
    _appliquerDecision(idIns, STATUTS_INSCRIPTION.VALIDEE, 'test pointage', 'systeme-test');
    var jeton = genererJetonParticipant(idIns).jeton;

    // Cas autorise.
    res.casAutorise = pointerPresence(emailTest, jeton);
    console.log('Cas autorise : succes=' + res.casAutorise.succes + ' msg=' + res.casAutorise.message);

    // Cas doublon.
    res.casDoublon = pointerPresence(emailTest, jeton);
    console.log('Cas doublon : code=' + res.casDoublon.code);

    // Nettoyage.
    supprimerLigne(ONGLETS.PRESENCES, 'ID_Inscription', idIns);
    supprimerLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idIns);
    var map = _lireJetons();
    Object.keys(map).forEach(function (h) { if (map[h] && map[h].idInscription === idIns) delete map[h]; });
    _ecrireJetons(map);
    res.nettoye = true;
    return res;
  } catch (e) {
    console.log('ECHEC testerPointage : ' + e);
    res.erreur = String(e);
    return res;
  }
}

function listerFormationsPourTest() {
  return lireObjets(ONGLETS.FORMATIONS);
}

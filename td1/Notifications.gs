/**
 * Notifications.gs
 * Envoi et tracabilite des e-mails de confirmation d'inscription.
 */

function _destinatairesConfirmes(idFormation) {
  var inscrits = lireObjets(ONGLETS.INSCRIPTIONS).filter(function (i) {
    return String(i.ID_Formation) === String(idFormation) &&
      i.Statut_Validation === STATUTS_INSCRIPTION.VALIDEE;
  });
  var deja = {};
  lireObjets(ONGLETS.NOTIFICATIONS).forEach(function (n) {
    if (n.Type === 'confirmation' && n.Statut_Envoi === 'Envoyé') {
      deja[String(n.ID_Inscription)] = true;
    }
  });
  return inscrits.map(function (i) {
    return {
      inscription: i,
      dejaNotifie: !!deja[String(i.ID_Inscription)]
    };
  });
}

function _formationTitre(idFormation) {
  var f = trouverParId(ONGLETS.FORMATIONS, 'ID_Formation', idFormation);
  return f ? f.Titre : idFormation;
}

function _messageConfirmation(ins, titreFormation, jetonAcces) {
  return 'Bonjour ' + (ins.Prenom || '') + ' ' + (ins.Nom || '') + ',\n\n' +
    'Votre inscription a la formation « ' + titreFormation + ' » a ete validee.\n\n' +
    'Pour enregistrer votre presence le jour J, rendez-vous sur la page de pointage ' +
    'et identifiez-vous avec :\n' +
    '  - E-mail : ' + ins.Email + '\n' +
    '  - Code d\'acces : ' + jetonAcces + '\n\n' +
    'Conservez ce code : il vous permettra aussi de deposer votre evaluation en fin de formation.\n\n' +
    'Cordialement,\nLe centre de formation';
}

function adminApercuNotifications(jeton, idFormation) {
  exigerAdmin(jeton);
  var liste = _destinatairesConfirmes(idFormation);
  return {
    succes: true,
    formation: _formationTitre(idFormation),
    destinataires: liste.map(function (x) {
      return {
        ID_Inscription: x.inscription.ID_Inscription,
        Nom: x.inscription.Nom,
        Prenom: x.inscription.Prenom,
        Email: x.inscription.Email,
        dejaNotifie: x.dejaNotifie
      };
    })
  };
}

function _envoyerUnEmail(destinataire, objet, corps) {
  MailApp.sendEmail({ to: destinataire, subject: objet, body: corps });
}

function adminEnvoyerConfirmations(jeton, idFormation, simulation) {
  exigerAdmin(jeton);
  var quota = MailApp.getRemainingDailyQuota();
  var liste = _destinatairesConfirmes(idFormation);
  var aEnvoyer = liste.filter(function (x) { return !x.dejaNotifie; });
  var simulationMode = simulation === true || simulation === 'true';
  var resultats = { succes: true, simulation: simulationMode, quotaRestant: quota, envoyes: 0, simules: 0, echecs: 0, details: [] };

  if (!simulationMode && quota < aEnvoyer.length) {
    journaliser('NOTIFICATION_CONFIRMATION', idFormation, 'ECHEC',
      'Quota insuffisant : ' + quota + ' < ' + aEnvoyer.length, 'admin');
    return { succes: false, erreur: 'Quota e-mail insuffisant (' + quota + ' restants, ' + aEnvoyer.length + ' requis).', resultats: resultats };
  }

  var titre = _formationTitre(idFormation);
  aEnvoyer.forEach(function (x) {
    var ins = x.inscription;
    var jeton = genererJetonParticipant(ins.ID_Inscription);
    var codeAcces = jeton.succes ? jeton.jeton : '(code indisponible)';
    var corps = _messageConfirmation(ins, titre, codeAcces);
    var idNotif = genererId('NOT');
    var statut = '';
    var erreur = '';
    try {
      if (simulationMode) {
        statut = 'Simulation';
        resultats.simules++;
      } else {
        _envoyerUnEmail(ins.Email, 'Confirmation inscription - ' + titre, corps);
        statut = 'Envoyé';
        resultats.envoyes++;
      }
    } catch (e) {
      statut = 'Échec';
      erreur = String(e);
      resultats.echecs++;
    }
    ajouterLigne(ONGLETS.NOTIFICATIONS, {
      ID_Notification: idNotif,
      ID_Inscription: ins.ID_Inscription,
      Type: 'confirmation',
      Destinataire: ins.Email,
      Statut_Envoi: statut,
      Date_Tentative: maintenantIso(),
      Message_Erreur: erreur
    });
    journaliser('NOTIFICATION_CONFIRMATION', ins.ID_Inscription, statut === 'Échec' ? 'ECHEC' : 'SUCCES',
      titre + ' -> ' + ins.Email + (erreur ? ' | ' + erreur : ''), 'admin');
    resultats.details.push({ email: ins.Email, statut: statut, erreur: erreur });
  });

  resultats.dejaNotifies = liste.length - aEnvoyer.length;
  return resultats;
}

// ---------- Test (simulation, aucun envoi reel) ----------

function testerSimulationNotification() {
  var formations = listerObjetsFormationsPourTest();
  var idFormation = formations.length ? formations[0].ID_Formation : null;
  if (!idFormation) {
    console.log('Aucune formation : simulation impossible.');
    return { succes: false, message: 'Aucune formation.' };
  }
  // Creer une inscription validee de test pour verifier le flux.
  var emailTest = 'notif.test.' + Date.now() + '@example.com';
  var res = enregistrerInscription({
    ID_Formation: idFormation, Nom: 'TEST', Prenom: 'NOTIF',
    Telephone: '000', Email: emailTest
  });
  if (!res.succes) {
    console.log('Inscription test impossible : ' + JSON.stringify(res));
    return { succes: false, message: 'Inscription test impossible.' };
  }
  var idIns = res.idInscription;
  try {
    _appliquerDecision(idIns, STATUTS_INSCRIPTION.VALIDEE, 'test simulation', 'systeme-test');
    // Simulation sans envoi : appeler la logique en mode simulation.
    var avant = lireObjets(ONGLETS.NOTIFICATIONS).length;
    var jetonAdmin = adminConnecter(getProp(PROP_CODE_ADMIN)).jeton;
    if (!jetonAdmin) throw new Error('CODE_ADMIN non configure pour la simulation.');
    var res2 = adminEnvoyerConfirmations(jetonAdmin, idFormation, true);
    var apres = lireObjets(ONGLETS.NOTIFICATIONS).length;
    console.log('=== testerSimulationNotification ===');
    console.log('Resultat : ' + JSON.stringify(res2.resultats || res2));
    console.log('Notifications ajoutees : ' + (apres - avant));
    // Nettoyage des donnees de test.
    supprimerLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idIns);
    var jetons = _lireJetons();
    Object.keys(jetons).forEach(function (h) {
      if (jetons[h] && jetons[h].idInscription === idIns) delete jetons[h];
    });
    _ecrireJetons(jetons);
    return { succes: true, resultats: res2, nettoye: true };
  } catch (e) {
    console.log('ECHEC simulation : ' + e);
    try { supprimerLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idIns); } catch (e2) {}
    return { succes: false, erreur: String(e) };
  }
}

function listerObjetsFormationsPourTest() {
  return lireObjets(ONGLETS.FORMATIONS);
}

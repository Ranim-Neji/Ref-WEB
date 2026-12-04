/**
 * Attestations.gs
 * Appariement des PDF Drive aux participants eligibles et envoi par e-mail.
 */

function _eligiblesAttestation(idFormation) {
  var inscrits = {};
  lireObjets(ONGLETS.INSCRIPTIONS).forEach(function (i) { inscrits[i.ID_Inscription] = i; });
  var avecPresence = {};
  lireObjets(ONGLETS.PRESENCES).forEach(function (p) { avecPresence[p.ID_Inscription] = p; });
  var avecEval = {};
  lireObjets(ONGLETS.EVALUATIONS).forEach(function (e) { avecEval[e.ID_Inscription] = e; });
  return lireObjets(ONGLETS.INSCRIPTIONS)
    .filter(function (i) {
      return String(i.ID_Formation) === String(idFormation) &&
        i.Statut_Validation === STATUTS_INSCRIPTION.VALIDEE &&
        avecPresence[i.ID_Inscription] &&
        avecEval[i.ID_Inscription];
    })
    .sort(function (a, b) {
      var da = avecPresence[a.ID_Inscription].Date_Pointage || '';
      var db = avecPresence[b.ID_Inscription].Date_Pointage || '';
      if (da !== db) return da < db ? -1 : 1;
      return String(a.ID_Inscription) < String(b.ID_Inscription) ? -1 : 1;
    })
    .map(function (i) {
      return {
        ID_Inscription: i.ID_Inscription,
        Nom: i.Nom, Prenom: i.Prenom, Email: i.Email,
        Date_Pointage: avecPresence[i.ID_Inscription].Date_Pointage
      };
    });
}

function _listerPdfNumerotes(dossierId) {
  var dossier = DriveApp.getFolderById(dossierId);
  var fichiers = dossier.getFiles();
  var pdfs = [];
  var numeros = {};
  var doublons = [];
  while (fichiers.hasNext()) {
    var f = fichiers.next();
    var nom = f.getName();
    var m = nom.match(/^(\d+)\.pdf$/i);
    if (!m) continue;
    var num = parseInt(m[1], 10);
    if (numeros[num]) doublons.push(num);
    numeros[num] = true;
    pdfs.push({ id: f.getId(), nom: nom, numero: num, url: f.getUrl() });
  }
  pdfs.sort(function (a, b) { return a.numero - b.numero; });
  return { pdfs: pdfs, doublons: doublons };
}

function adminPrevisualiserAttestations(jeton, idFormation, dossierId) {
  exigerAdmin(jeton);
  try {
    var eligibles = _eligiblesAttestation(idFormation);
    var liste = _listerPdfNumerotes(dossierId);
    var appariements = [];
    eligibles.forEach(function (e, idx) {
      var numero = idx + 1;
      var pdf = liste.pdfs.filter(function (p) { return p.numero === numero; })[0];
      appariements.push({
        numero: numero,
        ID_Inscription: e.ID_Inscription,
        Nom: e.Nom, Prenom: e.Prenom, Email: e.Email,
        fichierId: pdf ? pdf.id : null,
        fichierNom: pdf ? pdf.nom : null,
        fichierUrl: pdf ? pdf.url : null,
        statut: pdf ? 'OK' : 'FICHIER_ABSENT'
      });
    });
    var manquants = appariements.filter(function (a) { return !a.fichierId; });
    return {
      succes: true,
      eligibles: eligibles.length,
      doublons: liste.doublons,
      manquants: manquants.length,
      appariements: appariements
    };
  } catch (e) {
    journaliser('ATTESTATION_PREVISUALISATION', idFormation, 'ECHEC', String(e), 'admin');
    return { succes: false, erreur: String(e && e.message ? e.message : e) };
  }
}

function adminConfirmerAppariement(jeton, idFormation, appariements) {
  exigerAdmin(jeton);
  if (!Array.isArray(appariements) || !appariements.length) {
    return { succes: false, erreur: 'Aucun appariement fourni.' };
  }
  // Supprimer les attestations non encore envoyees pour cette formation (re-appariement).
  var existantes = lireObjets(ONGLETS.ATTESTATIONS).filter(function (a) {
    return String(a.ID_Formation) === String(idFormation) && a.Statut_Envoi !== 'Envoyé';
  });
  existantes.forEach(function (a) {
    supprimerLigne(ONGLETS.ATTESTATIONS, 'ID_Attestation', a.ID_Attestation);
  });
  var crees = 0;
  var ignores = 0;
  appariements.forEach(function (ap) {
    if (!ap.fichierId || !ap.ID_Inscription) { ignores++; return; }
    ajouterLigne(ONGLETS.ATTESTATIONS, {
      ID_Attestation: genererId('ATT'),
      ID_Inscription: ap.ID_Inscription,
      ID_Formation: idFormation,
      Numero: ap.numero,
      Fichier_Drive_ID: ap.fichierId,
      URL_Fichier: ap.fichierUrl || '',
      Statut_Envoi: 'À envoyer',
      Date_Envoi: '',
      Erreur_Envoi: ''
    });
    crees++;
  });
  journaliser('ATTESTATION_APPARIEMENT', idFormation, 'SUCCES',
    crees + ' associations creees, ' + ignores + ' ignorees', 'admin');
  return { succes: true, creees: crees, ignores: ignores };
}

function adminEnvoyerAttestations(jeton, idFormation, message, simulation) {
  exigerAdmin(jeton);
  var simulationMode = simulation === true || simulation === 'true';
  var quota = MailApp.getRemainingDailyQuota();
  var attestations = lireObjets(ONGLETS.ATTESTATIONS).filter(function (a) {
    return String(a.ID_Formation) === String(idFormation) && a.Statut_Envoi !== 'Envoyé';
  });
  if (!attestations.length) {
    return { succes: true, message: 'Aucune attestation en attente d\'envoi.', envoyes: 0, simules: 0, echecs: 0 };
  }
  if (!simulationMode && quota < attestations.length) {
    return { succes: false, erreur: 'Quota e-mail insuffisant (' + quota + ' < ' + attestations.length + ').' };
  }
  var inscrits = {};
  lireObjets(ONGLETS.INSCRIPTIONS).forEach(function (i) { inscrits[i.ID_Inscription] = i; });
  var formation = trouverParId(ONGLETS.FORMATIONS, 'ID_Formation', idFormation);
  var corpsBase = message ||
    'Bonjour,\n\nVeuillez trouver ci-joint votre attestation de formation « ' +
    (formation ? formation.Titre : idFormation) + ' ».\n\nCordialement,\nLe centre de formation';
  var stats = { succes: true, simulation: simulationMode, envoyes: 0, simules: 0, echecs: 0, details: [] };
  attestations.forEach(function (a) {
    var ins = inscrits[a.ID_Inscription] || {};
    var idNotif = genererId('NOT');
    var statut = '';
    var erreur = '';
    try {
      if (simulationMode) {
        statut = 'Simulation';
        stats.simules++;
      } else {
        var fichier = DriveApp.getFileById(a.Fichier_Drive_ID);
        var blob = fichier.getBlob().setName('attestation-' + a.Numero + '.pdf');
        MailApp.sendEmail({
          to: ins.Email,
          subject: 'Votre attestation - ' + (formation ? formation.Titre : ''),
          body: corpsBase.replace('{nom}', ins.Nom || '').replace('{prenom}', ins.Prenom || ''),
          attachments: [blob]
        });
        statut = 'Envoyé';
        stats.envoyes++;
      }
    } catch (e) {
      statut = 'Échec';
      erreur = String(e && e.message ? e.message : e);
      stats.echecs++;
    }
    majLigne(ONGLETS.ATTESTATIONS, 'ID_Attestation', a.ID_Attestation, {
      Statut_Envoi: statut === 'Simulation' ? 'À envoyer' : statut,
      Date_Envoi: statut === 'Envoyé' ? maintenantIso() : '',
      Erreur_Envoi: erreur
    });
    ajouterLigne(ONGLETS.NOTIFICATIONS, {
      ID_Notification: idNotif,
      ID_Inscription: a.ID_Inscription,
      Type: 'attestation',
      Destinataire: ins.Email || '',
      Statut_Envoi: statut,
      Date_Tentative: maintenantIso(),
      Message_Erreur: erreur
    });
    journaliser('ATTESTATION_ENvoi', a.ID_Attestation, statut === 'Échec' ? 'ECHEC' : 'SUCCES',
      (ins.Email || '') + ' | ' + a.Numero + (erreur ? ' | ' + erreur : ''), 'admin');
    stats.details.push({ numero: a.Numero, email: ins.Email, statut: statut, erreur: erreur });
  });
  return stats;
}

// ---------- Test ----------

function testerAppariementAttestations() {
  console.log('=== testerAppariementAttestations ===');
  try {
    var dossier = DriveApp.createFolder('TD1_TestAttestations_' + Date.now());
    var nbFichiers = 3;
    for (var i = 1; i <= nbFichiers; i++) {
      dossier.createFile(i + '.pdf', '%PDF-1.4 test ' + i);
    }
    // Creer 2 eligibles de test (valide + present + evalue).
    var formations = listerFormationsPourTest();
    if (!formations.length) { console.log('Aucune formation.'); return { succes: false }; }
    var idF = formations[0].ID_Formation;
    var ids = [];
    for (var k = 0; k < 2; k++) {
      var email = 'att.test.' + Date.now() + '.' + k + '@example.com';
      var ins = enregistrerInscription({
        ID_Formation: idF, Nom: 'TEST' + k, Prenom: 'ATT',
        Telephone: '0', Email: email
      });
      if (!ins.succes) continue;
      ids.push(ins.idInscription);
      _appliquerDecision(ins.idInscription, STATUTS_INSCRIPTION.VALIDEE, 'test att', 'systeme-test');
      var jeton = genererJetonParticipant(ins.idInscription).jeton;
      pointerPresence(email, jeton);
      soumettreEvaluation(email, jeton, { C1: 4, C2: 4, C3: 4, C4: 4, C5: 4 });
    }
    var codeAdmin = getProp(PROP_CODE_ADMIN);
    var jetonAdmin = codeAdmin ? adminConnecter(codeAdmin).jeton : '';
    var preview = adminPrevisualiserAttestations(jetonAdmin, idF, dossier.getId());
    console.log('Preview : ' + JSON.stringify(preview).substring(0, 500));
    // Nettoyage.
    ids.forEach(function (idIns) {
      supprimerLigne(ONGLETS.EVALUATIONS, 'ID_Inscription', idIns);
      supprimerLigne(ONGLETS.PRESENCES, 'ID_Inscription', idIns);
      supprimerLigne(ONGLETS.INSCRIPTIONS, 'ID_Inscription', idIns);
    });
    var fichiers = dossier.getFiles();
    while (fichiers.hasNext()) fichiers.next().setTrashed(true);
    dossier.setTrashed(true);
    console.log('Test termine, dossier de test supprime.');
    return { succes: true, preview: preview };
  } catch (e) {
    console.log('ECHEC testerAppariementAttestations : ' + e);
    return { succes: false, erreur: String(e) };
  }
}

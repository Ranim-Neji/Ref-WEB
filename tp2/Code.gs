/**
 * Code.gs
 * TP2 - Application intelligente d'audit SEO YouTube
 * Point d'entree de la Web App Google Apps Script.
 * Ce fichier ne fait aucun appel aux API YouTube ou Gemini :
 * il sert uniquement l'interface et permet de tester l'initialisation.
 */

/**
 * Point d'entree HTTP de la Web App.
 * Sers Index.html une fois ce fichier cree dans le meme projet.
 * @return {HtmlOutput}
 */
function doGet() {
  try {
    return HtmlService.createHtmlOutputFromFile('Index')
      .setTitle('Audit SEO YouTube - Agent Intelligent')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  } catch (e) {
    // Index.html n'existe pas encore : renvoyer une page d'erreur explicite.
    return HtmlService.createHtmlOutput(
      '<h2>Erreur de chargement</h2>' +
      '<p>Impossible de charger l\'interface <code>Index.html</code>.</p>' +
      '<p>' + String(e).replace(/</g, '&lt;') + '</p>'
    ).setTitle('Erreur - Audit SEO YouTube');
  }
}

/**
 * Test d'initialisation executable depuis l'editeur Apps Script.
 * Verifie que le projet se charge et que les proprietes sont lues,
 * SANS dependance sur Index.html ni sur les modules futurs.
 * Fonctionne meme si Index.html n'existe pas encore.
 */
function testerInitialisation() {
  try {
    var config = typeof verifierConfiguration === 'function'
      ? verifierConfiguration()
      : { ok: false, message: 'Configuration.gs absent : verifierConfiguration() introuvable.' };

    var resultat = {
      initialisation: 'OK',
      configuration: config,
      horodatage: new Date().toISOString()
    };

    Logger.log('=== Test d\'initialisation TP2_Audit_SEO_YouTube ===');
    Logger.log(JSON.stringify(resultat, null, 2));

    if (config && config.ok === false) {
      Logger.log('ATTENTION : des proprietes de script manquent ou sont invalides.');
      Logger.log('Consultez la section 6 du TP pour configurer YOUTUBE_API_KEY, GEMINI_API_KEY, etc.');
    }

    return resultat;
  } catch (e) {
    var erreur = {
      initialisation: 'ECHEC',
      erreur: String(e),
      horodatage: new Date().toISOString()
    };
    Logger.log(JSON.stringify(erreur, null, 2));
    return erreur;
  }
}

/**
 * Code.gs
 * Point d'entree unique de la Web App : routage par ?page= et include().
 */

var VUES = {
  inscription: 'Index.html',
  presence: 'Presence.html',
  evaluation: 'Evaluation.html',
  admin: 'Admin.html'
};

function doGet(e) {
  var page = 'inscription';
  if (e && e.parameter && e.parameter.page) {
    page = String(e.parameter.page).toLowerCase();
  }

  if (!VUES.hasOwnProperty(page)) {
    return pageStatique('Page introuvable',
      'La page demandee n\'existe pas. Retournez au <a href="?page=inscription">catalogue</a>.');
  }

  var nomFichier = VUES[page];
  try {
    return HtmlService.createTemplateFromFile(nomFichier).evaluate()
      .setTitle('Centre de Formation')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  } catch (err) {
    if (estErreurVueAbsente(err, nomFichier)) {
      return pageStatique('Interface en cours de developpement',
        'La vue « ' + page + ' ' + nomFichier + '.html » n\'est pas encore disponible. Revenez bientot.');
    }
    throw err;
  }
}

function include(nomFichier) {
  try {
    return HtmlService.createHtmlOutputFromFile(nomFichier).getContent();
  } catch (err) {
    if (estErreurVueAbsente(err, nomFichier)) {
      return '<!-- Fragment absent : ' + nomFichier + '.html -->';
    }
    throw err;
  }
}

function estErreurVueAbsente(err, nomFichier) {
  var message = String((err && err.message) || err || '');
  var nom = String(nomFichier || '') ;
  return /ENOENT|no such file|not found|does not exist|introuvable/i.test(message) ||
    message.indexOf(nom) !== -1;
}

function pageStatique(titre, corpsHtml) {
  return HtmlService.createHtmlOutput(
    '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + titre + '</title>' +
    '<style>body{font-family:system-ui,sans-serif;display:flex;align-items:center;' +
    'justify-content:center;min-height:100vh;margin:0;background:#f4f6fb;color:#222;}' +
    '.carte{background:#fff;padding:2.5rem 3rem;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.08);' +
    'text-align:center;max-width:480px;}h1{font-size:1.4rem;margin-top:0;}' +
    'a{color:#2563eb;}</style></head><body><div class="carte">' +
    '<h1>' + titre + '</h1><p>' + corpsHtml + '</p></div></body></html>'
  ).setTitle(titre);
}

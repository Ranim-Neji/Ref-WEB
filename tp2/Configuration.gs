/**
 * Configuration.gs
 * TP2 - Application intelligente d'audit SEO YouTube
 * Lecture des proprietes du script et verification de la configuration.
 * AUCUNE cle API n'est codee en dur ni affichee.
 */

var NOM_PROPRIETES = {
  CLE_YOUTUBE: 'YOUTUBE_API_KEY',
  CLE_GEMINI: 'GEMINI_API_KEY',
  MODELE_GEMINI: 'GEMINI_MODEL',
  MODELES_FALLBACK: 'GEMINI_FALLBACK_MODELS',
  MAX_VIDEOS: 'MAX_VIDEOS_ANALYSE'
};

var LIMITES_DEFAUT = {
  MAX_VIDEOS: 2,          // limite stricte : 2 videos maximum
  MAX_COMMENTAIRES_PAR_VIDEO: 10
};

/**
 * Lit une propriete de script (chaine vide si absente).
 * @param {string} nom
 * @return {string}
 */
function lirePropriete(nom) {
  try {
    var valeur = PropertiesService.getScriptProperties().getProperty(nom);
    return valeur === null || valeur === undefined ? '' : String(valeur).trim();
  } catch (e) {
    return '';
  }
}

/**
 * Retourne la configuration complete de l'application.
 * Les cles sont lues depuis les proprietes du script uniquement.
 * @return {Object}
 */
function obtenirConfiguration() {
  var maxVideosBrut = parseInt(lirePropriete(NOM_PROPRIETES.MAX_VIDEOS), 10);
  var maxVideos = isNaN(maxVideosBrut) ? LIMITES_DEFAUT.MAX_VIDEOS : maxVideosBrut;
  // Limite stricte : jamais plus de 2 videos, jamais moins de 1.
  maxVideos = Math.max(1, Math.min(2, maxVideos));

  var modelesFallbackBrut = lirePropriete(NOM_PROPRIETES.MODELES_FALLBACK);
  var modelesFallback = modelesFallbackBrut === ''
    ? []
    : modelesFallbackBrut.split(',').map(function (m) { return m.trim(); })
        .filter(function (m) { return m !== ''; });

  return {
    cleYoutube: lirePropriete(NOM_PROPRIETES.CLE_YOUTUBE),
    cleGemini: lirePropriete(NOM_PROPRIETES.CLE_GEMINI),
    modelePrincipal: lirePropriete(NOM_PROPRIETES.MODELE_GEMINI),
    modelesFallback: modelesFallback,
    maxVideos: maxVideos,
    maxCommentairesParVideo: LIMITES_DEFAUT.MAX_COMMENTAIRES_PAR_VIDEO
  };
}

/**
 * Verifie la configuration et signale les cles absentes SANS les afficher.
 * @return {Object} { ok, manquants, avertissements }
 */
function verifierConfiguration() {
  var cfg = obtenirConfiguration();
  var manquants = [];
  var avertissements = [];

  if (cfg.cleYoutube === '') {
    manquants.push('YOUTUBE_API_KEY (cle YouTube Data API v3 absente)');
  }
  if (cfg.cleGemini === '') {
    manquants.push('GEMINI_API_KEY (cle Gemini API absente)');
  }
  if (cfg.modelePrincipal === '') {
    avertissements.push('GEMINI_MODEL non defini : un modele par defaut sera utilise.');
  }
  if (cfg.modelesFallback.length === 0) {
    avertissements.push('GEMINI_FALLBACK_MODELS vide : aucun basculement automatique ne sera possible.');
  }
  if (lirePropriete(NOM_PROPRIETES.MAX_VIDEOS) !== '' && isNaN(parseInt(lirePropriete(NOM_PROPRIETES.MAX_VIDEOS), 10))) {
    avertissements.push('MAX_VIDEOS_ANALYSE n\'est pas un nombre : la valeur par defaut (2) sera utilisee.');
  }

  return {
    ok: manquants.length === 0,
    manquants: manquants,
    avertissements: avertissements,
    maxVideosEffectif: cfg.maxVideos,
    nombreModelesFallback: cfg.modelesFallback.length
  };
}

/**
 * Masque les cles API presentes dans un texte d'erreur.
 * Utilitaire partage pour ne jamais exposer une cle dans les logs ou l'UI.
 * @param {string} texte
 * @return {string}
 */
function masquerClesDansTexte(texte) {
  var cfg;
  try { cfg = obtenirConfiguration(); } catch (e) { cfg = null; }
  var cles = [];
  if (cfg) {
    if (cfg.cleYoutube) cles.push(cfg.cleYoutube);
    if (cfg.cleGemini) cles.push(cfg.cleGemini);
  }
  // Masquer aussi toute sequence ressemblant a une cle API Google (AIza...).
  cles.push('AIza[0-9A-Za-z_\\-]{20,}');

  var resultat = String(texte === null || texte === undefined ? '' : texte);
  cles.forEach(function (cle) {
    if (cle.indexOf('AIza') === 0) {
      resultat = resultat.replace(new RegExp(cle, 'g'), '***CLE_MASQUEE***');
    } else {
      resultat = resultat.split(cle).join('***CLE_MASQUEE***');
    }
  });
  return resultat;
}

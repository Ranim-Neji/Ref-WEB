/**
 * YouTube.gs
 * TP2 - Application intelligente d'audit SEO YouTube
 * Collecte des donnees publiques via YouTube Data API v3 (sans OAuth).
 */

var YT_API_BASE = 'https://www.googleapis.com/youtube/v3/';

/**
 * Analyse une URL de chaine YouTube.
 * Formats acceptes : /channel/UC... et /@handle.
 * @param {string} url
 * @return {Object} { type:'channelId'|'handle', valeur } ou { type:'invalide', raison }
 */
function analyserUrlChaine(url) {
  if (typeof url !== 'string' || url.trim() === '') {
    return { type: 'invalide', raison: 'L\'URL est vide.' };
  }
  var u = url.trim();
  // Ajouter le scheme si absent pour simplifier l'analyse.
  if (u.indexOf('http') !== 0) { u = 'https://' + u; }

  var mChannel = u.match(/youtube\.com\/channel\/(UC[\w-]{20,})/i);
  if (mChannel) {
    return { type: 'channelId', valeur: mChannel[1] };
  }
  var mHandle = u.match(/youtube\.com\/@([\w.\-]+)/i);
  if (mHandle) {
    return { type: 'handle', valeur: mHandle[1] };
  }
  // Formats connus mais non pris en charge par ce TP.
  if (/youtube\.com\/(c|user)\//i.test(u)) {
    return {
      type: 'invalide',
      raison: 'Format non pris en charge : utilisez une URL /channel/UC... ou /@handle.'
    };
  }
  return {
    type: 'invalide',
    raison: 'URL non reconnue. Formats acceptes : https://www.youtube.com/channel/UC... ou https://www.youtube.com/@handle'
  };
}

/**
 * Effectue un appel GET vers l'API YouTube et retourne le JSON parse.
 * @param {string} endpoint  ex. 'channels' ou 'videos'
 * @param {Object} params    parametres de requete
 * @param {string} cleApi
 * @return {Object} JSON de reponse ou leve une erreur explicite
 */
function appelYouTubeApi(endpoint, params, cleApi) {
  var url = YT_API_BASE + endpoint + '?' + Object.keys(params)
    .map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); })
    .join('&') + '&key=' + encodeURIComponent(cleApi);

  var reponse;
  try {
    reponse = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  } catch (e) {
    throw new Error('Erreur reseau lors de l\'appel a l\'API YouTube : ' + masquerClesDansTexte(String(e)));
  }

  var code = reponse.getResponseCode();
  var corps = reponse.getContentText();
  var json;
  try { json = JSON.parse(corps); } catch (e) { json = null; }

  if (code !== 200) {
    var raison = '';
    if (json && json.error && json.error.errors && json.error.errors.length > 0) {
      raison = json.error.errors.map(function (er) { return er.reason + ' : ' + er.message; }).join(' | ');
    } else if (json && json.error && json.error.message) {
      raison = json.error.message;
    } else {
      raison = 'HTTP ' + code;
    }
    if (code === 403 && /quota/i.test(raison)) {
      throw new Error('Quota de l\'API YouTube depasse ou cle refusee (403). Verifiez YOUTUBE_API_KEY et les quotas Google Cloud. Détail : ' + masquerClesDansTexte(raison));
    }
    throw new Error('Erreur API YouTube (HTTP ' + code + ') : ' + masquerClesDansTexte(raison));
  }
  return json;
}

/**
 * Recupere les metadonnees d'une chaine a partir de son ID.
 * @param {string} channelId
 * @param {string} cleApi
 * @return {Object|null}
 */
function infosChaineParId(channelId, cleApi) {
  var json = appelYouTubeApi('channels', {
    part: 'snippet,contentDetails',
    id: channelId,
    fields: 'items(id,snippet(title,description,customUrl,thumbnails),contentDetails(relatedPlaylists(uploads)))'
  }, cleApi);
  if (!json.items || json.items.length === 0) { return null; }
  var it = json.items[0];
  return {
    id: it.id,
    titre: it.snippet ? it.snippet.title : '',
    description: it.snippet ? it.snippet.description : '',
    url: 'https://www.youtube.com/channel/' + it.id,
    playlistUploads: it.contentDetails && it.contentDetails.relatedPlaylists
      ? it.contentDetails.relatedPlaylists.uploads : null
  };
}

/**
 * Resout un @handle en ID de chaine.
 * @param {string} handle
 * @param {string} cleApi
 * @return {Object|null} infos de chaine ou null
 */
function resoudreHandle(handle, cleApi) {
  var json = appelYouTubeApi('channels', {
    part: 'id,snippet,contentDetails',
    forHandle: handle,
    fields: 'items(id,snippet(title,description,customUrl,thumbnails),contentDetails(relatedPlaylists(uploads)))'
  }, cleApi);
  if (!json.items || json.items.length === 0) { return null; }
  var it = json.items[0];
  return {
    id: it.id,
    titre: it.snippet ? it.snippet.title : '',
    description: it.snippet ? it.snippet.description : '',
    url: 'https://www.youtube.com/channel/' + it.id,
    playlistUploads: it.contentDetails && it.contentDetails.relatedPlaylists
      ? it.contentDetails.relatedPlaylists.uploads : null
  };
}

/**
 * Recupere jusqu'a `limite` videos publiques recentes d'une chaine (2 max).
 * @param {string} url       URL /channel/UC... ou /@handle
 * @param {number} limite    nombre max de videos (borne a [1, 2])
 * @param {Array} [trace]    journal de tracage optionnel
 * @return {Object} { ok, chaine, videos, erreur? }
 */
function recupererVideosChaine(url, limite, trace) {
  var journal = (trace && typeof trace.push === 'function') ? trace : [];
  function tracer(etape, statut, details) {
    journal.push({
      horodatage: new Date().toISOString(),
      etape: etape,
      statut: statut,
      details: details || ''
    });
  }

  try {
    var cfg = obtenirConfiguration();
    var max = Math.max(1, Math.min(cfg.maxVideos, parseInt(limite, 10) || cfg.maxVideos));

    if (!cfg.cleYoutube) {
      tracer('Configuration', 'erreur', 'Clé YouTube Data API absente');
      return { ok: false, erreur: '[CLE_YOUTUBE_MANQUANTE] Renseignez la propriété YOUTUBE_API_KEY dans les paramètres du script.', traceExecution: journal };
    }

    var analyse = analyserUrlChaine(url);
    if (analyse.type === 'invalide') {
      tracer('Validation URL', 'erreur', analyse.raison);
      return { ok: false, erreur: analyse.raison, traceExecution: journal };
    }

    tracer('Validation URL', 'ok', 'Format reconnu : ' + analyse.type + ' (' + analyse.valeur.substring(0, 30) + (analyse.valeur.length > 30 ? '…' : '') + ')');

    // 1. Resoudre la chaine.
    var chaine = null;
    if (analyse.type === 'channelId') {
      chaine = infosChaineParId(analyse.valeur, cfg.cleYoutube);
    } else {
      chaine = resoudreHandle(analyse.valeur, cfg.cleYoutube);
    }
    if (!chaine) {
      tracer('Resolution chaine', 'erreur', 'Chaine introuvable ou privee.');
      return { ok: false, erreur: 'Chaine introuvable ou inaccessible. Verifiez l\'URL et assurez-vous que la chaine est publique.', traceExecution: journal };
    }
    tracer('Resolution chaine', 'ok', 'Chaine : ' + chaine.titre + ' (' + chaine.id + ')');

    // 2. Recuperer la playlist des uploads.
    var playlistId = chaine.playlistUploads;
    if (!playlistId) {
      tracer('Playlist uploads', 'erreur', 'Playlist d\'uploads indisponible.');
      return { ok: false, erreur: 'Impossible de retrouver la playlist des videos de la chaine.', traceExecution: journal };
    }

    var liste = appelYouTubeApi('playlistItems', {
      part: 'snippet',
      playlistId: playlistId,
      maxResults: String(max),
      fields: 'items(snippet(resourceId(videoId),publishedAt,title,description))'
    }, cfg.cleYoutube);

    // Filtrer les identifiants video de 11 caracteres exactement.
    var items = (liste.items || []).map(function (it) {
      return it.snippet && it.snippet.resourceId ? it.snippet.resourceId.videoId : null;
    }).filter(function (id) {
      return typeof id === 'string' && /^[\w-]{11}$/.test(id);
    }).slice(0, max);

    if (items.length === 0) {
      tracer('Recuperation videos', 'avertissement', 'Aucune video publique recente trouvee.');
      return { ok: true, chaine: chaine, videos: [], traceExecution: journal };
    }
    tracer('Recuperation videos', 'ok', items.length + ' video(s) identifiee(s) (limite ' + max + ').');

    // 3. Details + statistiques de chaque video.
    var details = appelYouTubeApi('videos', {
      part: 'snippet,statistics,contentDetails',
      id: items.join(','),
      fields: 'items(id,snippet(title,description,publishedAt,channelTitle,tags,categoryId,thumbnails),statistics(viewCount,likeCount,commentCount),contentDetails(duration))'
    }, cfg.cleYoutube);

    var videos = (details.items || []).map(function (v) {
      var s = v.snippet || {};
      var st = v.statistics || {};
      var mini = s.thumbnails || {};
      var urlMini = (mini.high && mini.high.url) || (mini.medium && mini.medium.url) || (mini.default && mini.default.url) || '';
      function num(x) { var n = parseInt(x, 10); return isNaN(n) ? 0 : n; }
      return {
        id: v.id,
        titre: s.title || '',
        description: s.description || '',
        url: 'https://www.youtube.com/watch?v=' + v.id,
        publieLe: s.publishedAt || '',
        miniature: urlMini,
        categorie: s.categoryId || '',
        tags: Array.isArray(s.tags) ? s.tags : [],
        duree: v.contentDetails ? v.contentDetails.duration || '' : '',
        statistiques: {
          vues: num(st.viewCount),
          likes: num(st.likeCount),
          commentaires: num(st.commentCount)
        }
      };
    });

    tracer('Details videos', 'ok', videos.length + ' video(s) avec metadonnees et statistiques publiques.');
    return { ok: true, chaine: chaine, videos: videos, traceExecution: journal };
  } catch (e) {
    var message = masquerClesDansTexte(String(e && e.message ? e.message : e));
    tracer('Erreur', 'erreur', message);
    return { ok: false, erreur: message, traceExecution: journal };
  }
}

/**
 * Recupere les commentaires publics accessibles d'une video.
 * @param {string} idVideo  identifiant video (11 caracteres)
 * @param {number} limite   nombre max de commentaires
 * @param {Array} [trace]   journal de tracage optionnel
 * @return {Object} { ok, commentaires, desactives?, erreur? }
 */
function recupererCommentairesVideo(idVideo, limite, trace) {
  var journal = (trace && typeof trace.push === 'function') ? trace : [];
  function tracer(etape, statut, details) {
    journal.push({
      horodatage: new Date().toISOString(),
      etape: etape,
      statut: statut,
      details: details || ''
    });
  }

  try {
    if (typeof idVideo !== 'string' || !/^[\w-]{11}$/.test(idVideo)) {
      return { ok: false, erreur: 'Identifiant video invalide (11 caracteres attendus).', traceExecution: journal };
    }
    var cfg = obtenirConfiguration();
    var max = Math.max(1, Math.min(cfg.maxCommentairesParVideo, parseInt(limite, 10) || cfg.maxCommentairesParVideo));

    if (!cfg.cleYoutube) {
      return { ok: false, erreur: '[CLE_YOUTUBE_MANQUANTE] Renseignez la propriete YOUTUBE_API_KEY.', traceExecution: journal };
    }

    var json;
    try {
      json = appelYouTubeApi('commentThreads', {
        part: 'snippet',
        videoId: idVideo,
        maxResults: String(max),
        order: 'relevance',
        textFormat: 'plainText',
        fields: 'items(snippet(topLevelComment(snippet(authorDisplayName,textDisplay,likeCount,publishedAt)),totalReplyCount))'
      }, cfg.cleYoutube);
    } catch (e) {
      var msg = String(e && e.message ? e.message : e);
      // Commentaires desactives ou video sans commentaires : ce n'est pas une panne.
      if (/commentsDisabled|commentDisabled/i.test(msg) || /disabled/i.test(msg)) {
        tracer('Commentaires', 'avertissement', 'Commentaires desactives pour cette video.');
        return { ok: true, commentaires: [], desactives: true, traceExecution: journal };
      }
      throw e;
    }

    var commentaires = (json.items || []).map(function (it) {
      var sn = it.snippet && it.snippet.topLevelComment ? it.snippet.topLevelComment.snippet : {};
      return {
        auteur: sn.authorDisplayName || 'Anonyme',
        texte: sn.textDisplay || '',
        likes: parseInt(sn.likeCount, 10) || 0,
        publieLe: sn.publishedAt || '',
        reponses: it.snippet && it.snippet.totalReplyCount ? it.snippet.totalReplyCount : 0
      };
    });

    tracer('Commentaires', 'ok', commentaires.length + ' commentaire(s) accessible(s) pour la video ' + idVideo + '.');
    return { ok: true, commentaires: commentaires, desactives: false, traceExecution: journal };
  } catch (e) {
    var message = masquerClesDansTexte(String(e && e.message ? e.message : e));
    tracer('Commentaires', 'erreur', message);
    return { ok: false, erreur: message, commentaires: [], traceExecution: journal };
  }
}

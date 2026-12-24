
(function () {
  'use strict';
  var CACHE = 'agrez-radio-offline-v1';
  var MANIFEST_URL = './offline/offline-manifest.json';
  var state = { manifest: null, offlineTrack: null, offlineSecond: 0,
                reconnecting: false, skullTimer: null, onlineSince: null };

  function isApp() {
    return /[?&]source=app\b/.test(location.search) ||
      (window.matchMedia && (matchMedia('(display-mode: standalone)').matches ||
       matchMedia('(display-mode: fullscreen)').matches)) ||
      navigator.standalone === true;
  }
  function emit(name, detail) {
    window.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  }

  
  async function loadManifest() {
    if (state.manifest) return state.manifest;
    var r = await fetch(MANIFEST_URL, { cache: 'no-cache' });
    if (!r.ok) throw new Error('manifest ' + r.status);
    state.manifest = await r.json();
    return state.manifest;
  }
  async function downloadOffline(onProgress) {
    if (!isApp()) throw new Error('offline solo en la aplicación');
    if (!('caches' in window)) throw new Error('Cache Storage no disponible');
    var m = await loadManifest();
    if (navigator.storage && navigator.storage.persist) {
      try { await navigator.storage.persist(); } catch (e) {}
    }
    var cache = await caches.open(CACHE);
    var done = 0;
    for (var i = 0; i < m.tracks.length; i++) {
      var t = m.tracks[i];
      if (!(await cache.match(t.url))) await cache.add(t.url);
      done++;
      if (onProgress) onProgress(done, m.tracks.length, t);
      emit('agrez-offline-progress', { done: done, total: m.tracks.length, track: t });
    }
    await cache.add(MANIFEST_URL);
    localStorage.setItem('agrez-offline-ready', m.version);
    emit('agrez-offline-ready', { tracks: m.track_count, totalMb: m.total_mb });
    return m;
  }
  function mountButton(el) {
    if (!el || !isApp()) return;
    el.hidden = false;
    el.addEventListener('click', async function () {
      el.disabled = true;
      try {
        var m = await downloadOffline(function (d, total) {
          el.textContent = 'Descargando sin conexión… ' + d + '/' + total;
        });
        el.textContent = 'Sin conexión listo · ' + m.track_count +
          ' originales · ' + m.total_mb + ' MB';
      } catch (e) {
        el.disabled = false;
        el.textContent = 'Descargar para escuchar sin conexión';
        emit('agrez-offline-error', { error: String(e) });
      }
    });
  }

  
  function skullsAllowed() {
    return navigator.onLine && document.visibilityState === 'visible' &&
      !state.offlineTrack && state.onlineSince !== null;
  }
  function pauseSkulls() {
    if (state.skullTimer) { clearInterval(state.skullTimer); state.skullTimer = null; }
    state.onlineSince = null; 
    emit('agrez-skulls-paused', { reason: 'offline' });
  }
  function resumeSkulls(earnFn) {
    pauseSkullsSilent();
    state.onlineSince = Date.now(); 
    state.skullTimer = setInterval(function () {
      if (skullsAllowed() && typeof earnFn === 'function') earnFn();
    }, 180000);
    emit('agrez-skulls-resumed', {});
  }
  function pauseSkullsSilent() {
    if (state.skullTimer) { clearInterval(state.skullTimer); state.skullTimer = null; }
  }

  
  function noteOfflinePlayback(track, second) {
    state.offlineTrack = track || null;
    state.offlineSecond = Math.max(0, Number(second) || 0);
    if (track) pauseSkulls();
  }
  async function fetchLive(retries) {
    var last;
    for (var i = 0; i < (retries || 5); i++) {
      try {
        var r = await fetch('https://radio.agrezdraca.dpdns.org/api/live?t=' + Date.now(), { cache: 'no-store' });
        if (!r.ok) throw new Error('live ' + r.status);
        return await r.json();
      } catch (e) {
        last = e;
        await new Promise(function (res) { setTimeout(res, 800 * Math.pow(2, i)); });
      }
    }
    throw last;
  }
  function livePosition(live) {
    var pos = Number(live.positionSeconds != null ? live.positionSeconds :
              live.offsetSeconds != null ? live.offsetSeconds : live.position);
    var serverNow = Number(live.serverTimeMs || live.server_time_ms || 0);
    if (serverNow > 0) pos += Math.max(0, (Date.now() - serverNow) / 1000);
    return Math.max(0, pos);
  }
  async function reconnectToLive(hooks) {
    hooks = hooks || window.AGREZ_LIVE_PLAYER || {};
    if (!isApp() || state.reconnecting || !navigator.onLine) return null;
    state.reconnecting = true;
    var wasOffline = { track: state.offlineTrack, second: state.offlineSecond };
    try {
      var live = await fetchLive(5);
      var track = live.track || live.current || live;
      var second = livePosition(live);
      emit('agrez-live-reconnecting', { offline: wasOffline, live: track, second: second });
      if (typeof hooks.loadLive === 'function') {
        await hooks.loadLive(track, second); 
      }
      if (typeof hooks.fadeOutOffline === 'function') await hooks.fadeOutOffline(600);
      state.offlineTrack = null; state.offlineSecond = 0;
      if (typeof hooks.earnSkull === 'function') resumeSkulls(hooks.earnSkull);
      else { state.onlineSince = Date.now(); }
      emit('agrez-live-reconnected', { track: track, second: second });
      return { track: track, second: second };
    } finally { state.reconnecting = false; }
  }
  window.addEventListener('online', function () { reconnectToLive(); });
  window.addEventListener('offline', function () { pauseSkulls(); });

  window.AGREZ_OFFLINE = { isApp: isApp, downloadOffline: downloadOffline,
    mountButton: mountButton, noteOfflinePlayback: noteOfflinePlayback,
    reconnectToLive: reconnectToLive, pauseSkulls: pauseSkulls,
    resumeSkulls: resumeSkulls, skullsAllowed: skullsAllowed, state: state };
})();
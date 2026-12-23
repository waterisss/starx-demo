/* StarX web demo: stand-in for the Windows backend (Electron preload).
 * Everything is stored in the visitor's browser (localStorage). Nothing here
 * touches the visitor's real screen. Colour values are sent to the preview
 * scene on the parent page through postMessage. */
(function () {
  'use strict'

  var KEY = 'starx-demo-v2'
  var DEFAULTS = {
    brightness: 0, contrast: 0, exposure: 0, gamma: 0, saturation: 0, vibrance: 0,
    temperature: 0, hueRotation: 0, redChannel: 100, greenChannel: 100, blueChannel: 100
  }
  var CROSSHAIR_DEFAULT = {
    lines: true, tStyle: false, length: 6, thickness: 2, gap: 3, centerDot: false, dotSize: 2,
    circle: false, circleRadius: 10, color: '#00ff66', opacity: 100, outline: true, outlineThickness: 1
  }
  function preset(id, name, s) { return { id: id, name: name, isPreset: true, settings: Object.assign({}, DEFAULTS, s) } }

  function fresh() {
    return {
      settings: Object.assign({}, DEFAULTS),
      masterOn: true,
      activeProfile: 'preset-starx',
      language: 'EN',
      autoStart: false,
      shortcut: 'Ctrl+Alt+S',
      profiles: [
        preset('preset-starx', 'StarX', {})
      ],
      crosshair: { enabled: false, mode: 'classic', config: Object.assign({}, CROSSHAIR_DEFAULT), design: { layers: [] }, saved: [] },
      games: { enabled: false, rules: {} },
      discord: { enabled: false, appId: '' },
      displayMode: { width: 1920, height: 1080, refreshRate: 144 }
    }
  }

  var db
  try { db = JSON.parse(localStorage.getItem(KEY) || 'null') } catch (e) { db = null }
  if (!db || !db.profiles) db = fresh()
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch (e) { /* storage full or blocked */ } }
  function clone(v) { return JSON.parse(JSON.stringify(v)) }
  function ok(extra) { return Promise.resolve(Object.assign({ success: true }, extra || {})) }
  function noop() { return function () {} }
  function later(v) { return Promise.resolve(v) }

  function sendToPreview(settings, masterOn) {
    try { window.parent.postMessage({ type: 'starx-demo-colours', settings: settings, masterOn: masterOn }, '*') } catch (e) { /* not in a frame */ }
  }

  function modeFor(w, h, r) {
    return { width: w, height: h, refreshRate: r, pixelWidth: w, pixelHeight: h, hidpi: false }
  }
  var MODES = [
    [3840, 2160, 60], [2560, 1440, 144], [2560, 1440, 60], [1920, 1080, 240], [1920, 1080, 144],
    [1920, 1080, 60], [1680, 1050, 60], [1600, 900, 60], [1440, 1080, 144], [1280, 1024, 60],
    [1280, 720, 60], [1024, 768, 60]
  ].map(function (m) { return modeFor(m[0], m[1], m[2]) })

  function displays() {
    var cur = db.displayMode
    return [{
      id: 'demo-display-1', name: 'Demo Monitor', primary: true,
      current: modeFor(cur.width, cur.height, cur.refreshRate),
      native: modeFor(1920, 1080, 240),
      modes: MODES, scaling: 'default'
    }]
  }

  var GAMES = [
    { id: 'cs2', name: 'Counter-Strike 2' }, { id: 'valorant', name: 'Valorant' },
    { id: 'apex', name: 'Apex Legends' }, { id: 'fortnite', name: 'Fortnite' }, { id: 'rust', name: 'Rust' }
  ]
  function gamesState() { return { games: GAMES, rules: clone(db.games.rules), enabled: db.games.enabled } }

  function discordState() {
    return { enabled: db.discord.enabled, status: db.discord.enabled ? 'no-app-id' : 'off', hasAppId: !!db.discord.appId, builtIn: false, appId: db.discord.appId }
  }

  var now = Date.now()
  var expires = new Date(now + 30 * 86400000).toISOString()
  var license = { key: 'DEMO-DEMO-DEMO-DEMO', type: '1month', activatedAt: new Date(now).toISOString(), expiresAt: expires, machineId: 'demo' }

  window.starx = {
    window: {
      minimize: function () { return later() },
      maximize: function () { return later() },
      close: function () { return later() },
      setOpacity: function () { return later() }
    },
    license: {
      get: function () { return later(clone(license)) },
      activate: function () { return later({ success: true, record: clone(license) }) },
      check: function () { return later({ valid: true, type: license.type, expiresAt: license.expiresAt }) },
      deactivate: function () { return ok() },
      onRevoked: noop
    },
    settings: {
      get: function () { return later(clone(db.settings)) },
      save: function (s) { db.settings = Object.assign({}, DEFAULTS, s); save(); return ok() },
      reset: function () { db.settings = Object.assign({}, DEFAULTS); save(); sendToPreview(db.settings, db.masterOn); return ok({ settings: clone(db.settings) }) }
    },
    filter: {
      apply: function (s, masterOn) { sendToPreview(Object.assign({}, DEFAULTS, s), masterOn); return ok() }
    },
    profiles: {
      getAll: function () { return later(clone(db.profiles)) },
      getActive: function () { return later(db.activeProfile) },
      save: function (p) {
        var i = db.profiles.findIndex(function (x) { return x.id === p.id })
        if (i >= 0) db.profiles[i] = clone(p); else db.profiles.push(clone(p))
        save(); return ok()
      },
      delete: function (id) {
        db.profiles = db.profiles.filter(function (p) { return p.isPreset || p.id !== id })
        if (db.activeProfile === id) db.activeProfile = 'preset-starx'
        save(); return ok()
      },
      setActive: function (id) {
        db.activeProfile = id
        var p = db.profiles.find(function (x) { return x.id === id })
        if (p) { db.settings = Object.assign({}, DEFAULTS, p.settings); sendToPreview(db.settings, db.masterOn) }
        save(); return ok()
      },
      rename: function (id, name) {
        var p = db.profiles.find(function (x) { return x.id === id })
        if (p && !p.isPreset) { p.name = name; save(); return ok() }
        return later({ success: false, error: 'Profile not found or is a preset.' })
      }
    },
    app: {
      getLanguage: function () { return later(db.language) },
      setLanguage: function (l) { db.language = l; save(); return ok() },
      getMasterOn: function () { return later(db.masterOn) },
      setMasterOn: function (v) { db.masterOn = !!v; save(); sendToPreview(db.settings, db.masterOn); return ok() },
      getAutoStart: function () { return later(db.autoStart) },
      setAutoStart: function (on) { db.autoStart = !!on; save(); return later(db.autoStart) },
      getShortcut: function () { return later(db.shortcut) },
      setShortcut: function (acc) { db.shortcut = acc; save(); return later({ ok: true, shortcut: acc }) },
      diagnostics: function () { return later('StarX web demo\nNo real screen is changed in this demo.') },
      displayEngine: function () { return later({ label: 'Web demo', detail: 'Colours show in the preview next to the app.' }) },
      pcInfo: function () { return later({ colour: 'working', admin: true, hdr: 'Off', graphics: 'Demo GPU', monitors: 1 }) }
    },
    resolution: {
      list: function () { return later({ success: true, displays: displays() }) },
      apply: function (id, mode) {
        db.displayMode = { width: mode.width, height: mode.height, refreshRate: mode.refreshRate }
        save()
        return later({ success: true, note: 'Demo only: your real resolution was not changed.' })
      },
      confirm: function () { return ok() },
      revert: function () { return ok() },
      onChanged: noop,
      onReverted: noop
    },
    games: {
      get: function () { return later(gamesState()) },
      setRule: function (id, rule) {
        if (rule) db.games.rules[id] = clone(rule); else delete db.games.rules[id]
        save(); return later(Object.assign({ success: true }, gamesState()))
      },
      setEnabled: function (on) { db.games.enabled = !!on; save(); return later(Object.assign({ success: true }, gamesState())) }
    },
    onStatus: noop,
    getVersion: function () { return later('1.0.5') },
    update: {
      get: function () { return later({ status: 'none', version: '1.0.5', checkedAt: Date.now() }) },
      check: function () { return later({ status: 'none', version: '1.0.5', checkedAt: Date.now() }) },
      install: function () { return later() },
      onState: noop
    },
    quick: {
      get: function () { return later({ settings: clone(db.settings), masterOn: db.masterOn }) },
      set: function (p) {
        if (typeof p.vibrance === 'number') db.settings.vibrance = p.vibrance
        if (typeof p.masterOn === 'boolean') db.masterOn = p.masterOn
        save(); sendToPreview(db.settings, db.masterOn)
        return later({ settings: clone(db.settings), masterOn: db.masterOn })
      },
      openMain: function () { return later() },
      close: function () { return later() },
      onState: noop
    },
    onSettingsChanged: noop,
    discord: {
      get: function () { return later(discordState()) },
      set: function (on) { db.discord.enabled = !!on; save(); return later(discordState()) },
      setAppId: function (id) { db.discord.appId = id; save(); return later({ ok: true, state: discordState() }) },
      onStatus: noop
    },
    crosshair: {
      get: function () { return later(clone(db.crosshair)) },
      set: function (patch) { db.crosshair = Object.assign({}, db.crosshair, clone(patch)); save(); return later(clone(db.crosshair)) }
    },
    appearance: {
      getImage: function () { return later(null) },
      pickImage: function () { return later({ ok: false, error: 'Not available in the web demo.' }) },
      clearImage: function () { return later(true) }
    },
    shell: {
      openExternal: function (url) { if (/^https?:\/\//i.test(url)) window.open(url, '_blank', 'noopener'); return later() }
    }
  }

  // The real app tints its own window (document root filter) to cancel the
  // screen effect. There is no screen effect in the demo, so block that tint.
  ;(function blockAppTint() {
    var root = document.documentElement
    try {
      Object.defineProperty(root.style, 'filter', { configurable: true, get: function () { return '' }, set: function () {} })
    } catch (e) { /* fall back to the observer below */ }
    function clear() { if (root.style.getPropertyValue('filter')) root.style.removeProperty('filter') }
    new MutationObserver(clear).observe(root, { attributes: true, attributeFilter: ['style'] })
    clear()
  })()

  // Tell the preview which colours to start with
  window.addEventListener('load', function () { sendToPreview(db.settings, db.masterOn) })
})()

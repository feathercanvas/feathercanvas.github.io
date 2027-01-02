(() => {
  "use strict";

  // ===========================
  // CONSTANTS & DEFAULTS
  // ===========================
  const WORLD_LIMIT = 1_000_000;
  const MIN_ZOOM = 0.08;
  const MAX_ZOOM = 5;
  const GRID_STEP = 32;
  const DB_NAME = "InfiniteCanvasDB";
  const DB_STORE = "state";
  const DB_KEY = "canvas_v1";
  const LS_FALLBACK_KEY = "infinite_canvas_state_v1";
  const LANG_KEY = "infinite_canvas_lang";
  const MAX_HISTORY = 40;
  const MAX_CANVASES = 5;

  // ===========================
  // I18N (Default: English "en", toggleable to Slovak "sk")
  // ===========================
  let currentLang = localStorage.getItem(LANG_KEY) || "en";

  const I18N = {
    en: {
      pageTitle: "Infinite Canvas — Infinity Board",
      brandName: "Infinite Canvas",
      saved: "Saved",
      saving: "Saving...",
      storageFull: "Storage full",
      dropText: "Drop an image or file onto the canvas",
      export: "Export",
      exportPng: "Export as PNG",
      exportJson: "Export as JSON",
      importJson: "Import JSON",
      clearCanvas: "Clear canvas",
      layers: "Layers",
      layersHint: "Every new item is automatically placed on a new layer.",
      layersEmpty: "No layers yet.<br>Add an item using the bottom bar.",
      trashTitle: "Trash — deleted items",
      trashEmptyBtn: "Empty",
      trashNote: "Not saved in JSON export.",
      trashEmpty: "Trash is empty.",
      trashRestore: "Restore",
      trashDeletedAt: "Deleted",
      newCanvasTitle: "New canvas (max 5)",
      maxCanvasesToast: "Maximum of 5 canvases reached",
      canvasNameDefault: "Canvas",
      deleteCanvasConfirm: "Delete this canvas?",
      clearCanvasConfirm: "Clear all items on this canvas? (They will move to Trash)",
      renameHint: "Double-click to rename",
      undoToast: "Undone",
      redoToast: "Redone",
      deletedToast: "Item deleted",
      restoredToast: "Item restored from trash",
      trashEmptiedToast: "Trash emptied",
      clearedToast: "Canvas moved to trash",
      lockedToast: "Locked in place",
      unlockedToast: "Unlocked",
      duplicatedToast: "Duplicated to a new layer",
      linkAddedToast: "Link added",
      exportedJsonToast: "Exported as JSON",
      exportedPngToast: "Exported as PNG",
      importedJsonToast: "JSON imported",
      invalidJsonToast: "Invalid JSON file",
      canvasEmptyToast: "Canvas is empty",
      itemLockedToast: "Item is locked",
      toolSelect: "Select",
      toolPan: "Pan",
      toolText: "Text",
      toolImage: "Image",
      toolShape: "Shape",
      toolMindmap: "Mind map",
      toolFile: "File",
      toolDraw: "Draw",
      toolLink: "Link",
      toolTrash: "Trash",
      shapeTitle: "Choose shape",
      shapeRect: "Rectangle",
      shapeCircle: "Circle",
      shapeTriangle: "Triangle",
      shapeDiamond: "Diamond",
      shapeStar: "Star",
      shapeSticky: "Sticky",
      shapeArrow: "Arrow",
      drawTitle: "Drawing tools",
      drawPen1: "Pen 1",
      drawPen2: "Pen 2",
      drawEraser: "Eraser",
      drawLaser: "Laser",
      drawWidth: "Width",
      eraserSize: "Size",
      eraserHint: "Drag across drawings to erase. They move to Trash.",
      laserDuration: "Duration",
      laserHint: "No layer created — fades out automatically.",
      linkTitle: "Add link",
      linkAddBtn: "Add",
      linkHint: "Automatically fetches preview image, title, description, and favicon (like Microsoft Whiteboard).",
      canvasesBtn: "Canvases",
      canvasesTitle: "Canvases",
      newCanvasBtn: "New canvas",
      renameCanvasTitle: "Click to rename (used as export filename)",
      mobileTools: "Tools",
      zoomTitle: "Zoom & View",
      fitContent: "Fit content",
      darkMode: "Dark mode",
      lightMode: "Light mode",
      langSwitch: "Language:",
      bgTransparent: "Transparent",
      bgColorPick: "Color",
      layerText: "Text",
      layerImage: "Image",
      layerShape: "Shape",
      layerMindmap: "Mind map",
      layerFile: "File",
      layerDrawing: "Drawing",
      layerLink: "Link",
      defaultText: "New text\nDouble-click to edit",
      defaultSticky: "Note...",
      mmRoot: "Main idea",
      mmIdea: "Idea",
      mmBranch: "New branch",
      ctxFill: "Fill",
      ctxStroke: "Stroke",
      ctxOpacity: "Opacity",
      ctxColor: "Color",
      ctxAddBranch: "+ Branch",
      ctxOpen: "Open ↗",
      ctxEdit: "Edit",
      ctxDup: "Duplicate (Ctrl+D)",
      ctxLock: "Lock in place",
      ctxUnlock: "Unlock",
      ctxDelete: "Delete (Delete)",
      promptLinkTitle: "Link title:",
      promptLinkDesc: "Link description:",
      promptLinkImg: "Preview image URL (optional):",
      dblRenameLayer: "Double-click to rename",
      layerHide: "Hide",
      layerShow: "Show",
      layerUp: "Move up",
      layerDown: "Move down",
      layerDelete: "Delete layer",
      pastedImageToast: "Image pasted from clipboard",
    },
    sk: {
      pageTitle: "Nekonečné Plátno — Infinity Board",
      brandName: "Nekonečné Plátno",
      saved: "Uložené",
      saving: "Ukladám...",
      storageFull: "Plná pamäť",
      dropText: "Pusti obrázok alebo súbor na plátno",
      export: "Export",
      exportPng: "Exportovať ako PNG",
      exportJson: "Exportovať ako JSON",
      importJson: "Importovať JSON",
      clearCanvas: "Vyčistiť celé plátno",
      layers: "Vrstvy",
      layersHint: "Každý nový prvok sa automaticky uloží na novú vrstvu.",
      layersEmpty: "Zatiaľ nemáš žiadne vrstvy.<br>Pridaj prvok cez lištu dole.",
      trashTitle: "Kôš — vymazané veci",
      trashEmptyBtn: "Vyprázdniť",
      trashNote: "Neukladá sa do JSON exportu.",
      trashEmpty: "Kôš je prázdny.",
      trashRestore: "Vrátiť",
      trashDeletedAt: "Zmazané",
      newCanvasTitle: "Nové plátno (max 5)",
      maxCanvasesToast: "Maximum je 5 pláten",
      canvasNameDefault: "Plátno",
      deleteCanvasConfirm: "Zmazať toto plátno?",
      clearCanvasConfirm: "Naozaj chceš vymazať celý obsah plátna? (Presunie sa do koša)",
      renameHint: "Klikni pre premenovanie",
      undoToast: "Vrátené späť",
      redoToast: "Znova vykonané",
      deletedToast: "Prvok zmazaný",
      restoredToast: "Prvok vrátený z koša",
      trashEmptiedToast: "Kôš vyprázdnený",
      clearedToast: "Plátno presunuté do koša",
      lockedToast: "Uzamknuté na mieste",
      unlockedToast: "Odomknuté",
      duplicatedToast: "Duplikované na novú vrstvu",
      linkAddedToast: "Prepojenie pridané",
      exportedJsonToast: "Exportované ako JSON",
      exportedPngToast: "Exportované ako PNG",
      importedJsonToast: "JSON úspešne importovaný",
      invalidJsonToast: "Neplatný JSON súbor",
      canvasEmptyToast: "Plátno je prázdne",
      itemLockedToast: "Položka je uzamknutá",
      toolSelect: "Výber",
      toolPan: "Posun",
      toolText: "Text",
      toolImage: "Obrázok",
      toolShape: "Predmet",
      toolMindmap: "Mindmapa",
      toolFile: "Súbor",
      toolDraw: "Kreslenie",
      toolLink: "Odkaz",
      toolTrash: "Kôš",
      shapeTitle: "Vyber predmet",
      shapeRect: "Obdĺžnik",
      shapeCircle: "Kruh",
      shapeTriangle: "Trojuholník",
      shapeDiamond: "Diamant",
      shapeStar: "Hviezda",
      shapeSticky: "Lístok",
      shapeArrow: "Šípka",
      drawTitle: "Nástroje kreslenia",
      drawPen1: "Ceruzka 1",
      drawPen2: "Ceruzka 2",
      drawEraser: "Guma",
      drawLaser: "Laser",
      drawWidth: "Hrúbka",
      eraserSize: "Veľkosť",
      eraserHint: "Ťahaj cez kresby pre vymazanie. Presunú sa do koša.",
      laserDuration: "Trvanie",
      laserHint: "Nevytvára vrstvu — po zvolenom čase sám zmizne.",
      linkTitle: "Pridať prepojenie",
      linkAddBtn: "Pridať",
      linkHint: "Automaticky načíta obrázok, nadpis, popis a ikonu webu (ako v Microsoft Whiteboard).",
      canvasesBtn: "Plátna",
      canvasesTitle: "Plátna",
      newCanvasBtn: "Nové plátno",
      renameCanvasTitle: "Klikni pre premenovanie (názov sa použije aj pre export)",
      mobileTools: "Nástroje",
      zoomTitle: "Zoom & Zobrazenie",
      fitContent: "Vycentrovať",
      darkMode: "Tmavý režim",
      lightMode: "Svetlý režim",
      langSwitch: "Jazyk:",
      bgTransparent: "Priehľadné",
      bgColorPick: "Farba",
      layerText: "Text",
      layerImage: "Obrázok",
      layerShape: "Predmet",
      layerMindmap: "Mindmapa",
      layerFile: "Súbor",
      layerDrawing: "Kresba",
      layerLink: "Odkaz",
      defaultText: "Nový text\nDvojklikom upravíš",
      defaultSticky: "Poznámka...",
      mmRoot: "Hlavná myšlienka",
      mmIdea: "Nápad",
      mmBranch: "Nová vetva",
      ctxFill: "Výplň",
      ctxStroke: "Obrys",
      ctxOpacity: "Krytie",
      ctxColor: "Farba",
      ctxAddBranch: "+ Vetva",
      ctxOpen: "Otvoriť ↗",
      ctxEdit: "Upraviť",
      ctxDup: "Duplikovať (Ctrl+D)",
      ctxLock: "Uzamknúť na mieste",
      ctxUnlock: "Odomknúť",
      ctxDelete: "Zmazať (Delete)",
      promptLinkTitle: "Nadpis odkazu:",
      promptLinkDesc: "Popis odkazu:",
      promptLinkImg: "URL obrázka ukážky (môže byť prázdne):",
      dblRenameLayer: "Dvojklik pre premenovanie",
      layerHide: "Skryť",
      layerShow: "Zobraziť",
      layerUp: "Vyššie",
      layerDown: "Nižšie",
      layerDelete: "Zmazať vrstvu",
      pastedImageToast: "Obrázok vložený zo schránky",
    },
  };

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  const SHAPE_PRESETS = {
    rect: { w: 190, h: 120, fill: "#dbeafe", stroke: "#2563eb", label: "Obdĺžnik", text: "", borderRadius: 2 },
    circle: { w: 150, h: 150, fill: "#fef3c7", stroke: "#d97706", label: "Kruh", text: "" },
    triangle: { w: 170, h: 150, fill: "#fce7f3", stroke: "#db2777", label: "Trojuholník", text: "" },
    diamond: { w: 170, h: 150, fill: "#ede9fe", stroke: "#7c3aed", label: "Diamant", text: "" },
    star: { w: 160, h: 160, fill: "#fef9c3", stroke: "#ca8a04", label: "Hviezda", text: "" },
    sticky: { w: 220, h: 200, fill: "#fef08a", stroke: "#eab308", label: "Lístok", text: "Poznámka..." },
    arrow: { w: 220, h: 70, fill: "transparent", stroke: "#0f172a", label: "Šípka", text: "" },
  };

  // ===========================
  // STATE
  // ===========================
  let state = {
    camera: { x: 0, y: 0, zoom: 1 },
    layers: [], // bottom to top: index 0 is lowest z-index
    items: [],  // each item has layerId
  };

  let selectedId = null;
  let activeTool = "select"; // "select" | "hand" | "draw"
  let isSpaceDown = false;
  let editingId = null;
  let history = [];
  let historyIndex = -1;
  let saveTimer = null;
  let layerCounters = { text: 0, image: 0, shape: 0, mindmap: 0, file: 0, drawing: 0, link: 0 };

  // Drawing brush state (2 independent pens, eraser, laser pointer)
  let drawMode = "pen1"; // "pen1" | "pen2" | "eraser" | "laser"
  const penConfigs = {
    pen1: { color: "#0f172a", size: 4 },
    pen2: { color: "#2563eb", size: 4 },
  };
  let eraserSize = 24;
  let laserColor = "#ef4444";
  let laserDuration = 3; // seconds: 1, 3, 5, or 8

  // In-memory Trash (deliberately NOT exported to JSON)
  let trash = [];

  // Multi-canvas support (up to MAX_CANVASES = 5)
  let canvases = []; // [{ id, name, camera, layers, items, layerCounters }]
  let activeCanvasId = null;
  let projectName = ""; // empty = defaults to localized "Infinite Canvas" / "Nekonečné Plátno"

  function getDisplayProjectName() {
    return (projectName && projectName.trim()) ? projectName.trim() : t("brandName");
  }

  function getExportFilename(ext) {
    const base = getDisplayProjectName()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "infinite-canvas";
    return `${base}.${ext}`;
  }

  // DOM References
  const viewport = document.getElementById("viewport");
  const gridBg = document.getElementById("grid-bg");
  const world = document.getElementById("world");
  const selOverlay = document.getElementById("selection-overlay");
  const selBox = document.getElementById("sel-box");
  const selBadge = document.getElementById("sel-badge");
  const contextBar = document.getElementById("context-bar");
  const layersPanel = document.getElementById("layers-panel");
  const layersList = document.getElementById("layers-list");
  const layersCount = document.getElementById("layers-count");
  const btnToggleLayers = document.getElementById("btn-toggle-layers");
  const saveStatus = document.getElementById("save-status");
  const saveStatusText = document.getElementById("save-status-text");
  const zoomReadout = document.getElementById("btn-zoom-reset");
  const zoomDockLbl = document.getElementById("btn-zoom-reset-lbl");
  const zoomPopover = document.getElementById("zoom-popover");
  const toolsPopover = document.getElementById("tools-popover");
  const btnMobileZoom = document.getElementById("btn-mobile-zoom");
  const btnMobileTools = document.getElementById("btn-mobile-tools");
  const btnThemeToggleTop = document.getElementById("btn-theme-toggle-top");
  const iconMoonTop = document.getElementById("icon-moon-top");
  const iconSunTop = document.getElementById("icon-sun-top");
  const btnLangToggleTop = document.getElementById("btn-lang-toggle-top");
  const langLabelTop = document.getElementById("lang-label-top");
  const btnPanSelectToggle = document.getElementById("btn-pan-select-toggle");
  const iconModeSelect = document.getElementById("icon-mode-select");
  const iconModeHand = document.getElementById("icon-mode-hand");
  const lblPanSelect = document.getElementById("lbl-pan-select");
  const shapePicker = document.getElementById("shape-picker");
  const drawPopover = document.getElementById("draw-popover");
  const linkPopover = document.getElementById("link-popover");
  const linkForm = document.getElementById("link-form");
  const linkUrlInput = document.getElementById("link-url-input");
  const linkSubmitBtn = document.getElementById("link-submit-btn");
  const trashPopover = document.getElementById("trash-popover");
  const trashList = document.getElementById("trash-list");
  const trashBadge = document.getElementById("trash-badge");
  const exportMenu = document.getElementById("export-menu");
  const dropOverlay = document.getElementById("drop-overlay");
  const toolCursor = document.getElementById("tool-cursor");
  const laserTrailSvg = document.getElementById("laser-trail-svg");
  const toastEl = document.getElementById("toast");
  const activeCanvasNameInput = document.getElementById("active-canvas-name-input");
  const btnCanvasesMenu = document.getElementById("btn-canvases-menu");
  const canvasesPopover = document.getElementById("canvases-popover");
  const canvasListEl = document.getElementById("canvas-list");
  const canvasesCountEl = document.getElementById("canvases-count");
  const canvasesLimitEl = document.getElementById("canvases-limit");
  const btnAddCanvas = document.getElementById("btn-add-canvas");
  const btnLangToggle = document.getElementById("btn-lang-toggle");
  const langLabel = document.getElementById("lang-label");

  const inputImage = document.getElementById("input-image");
  const inputFile = document.getElementById("input-file");
  const inputImportJson = document.getElementById("input-import-json");

  // ===========================
  // UTILITIES
  // ===========================
  const uid = (prefix = "id") => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  function formatBytes(bytes) {
    if (!bytes && bytes !== 0) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function showToast(msg, duration = 2200) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.add("hidden"), duration);
  }

  function getLayer(layerId) {
    return state.layers.find((l) => l.id === layerId);
  }

  function getItem(id) {
    return state.items.find((it) => it.id === id);
  }

  function isItemLocked(item) {
    if (!item) return false;
    const layer = getLayer(item.layerId);
    return Boolean(item.locked || (layer && layer.locked));
  }

  function isItemVisible(item) {
    const layer = getLayer(item.layerId);
    return layer ? layer.visible !== false : true;
  }

  function screenToWorld(sx, sy) {
    const rect = viewport.getBoundingClientRect();
    return {
      x: (sx - rect.left - state.camera.x) / state.camera.zoom,
      y: (sy - rect.top - state.camera.y) / state.camera.zoom,
    };
  }

  function getViewportCenterWorld() {
    const rect = viewport.getBoundingClientRect();
    return {
      x: (rect.width / 2 - state.camera.x) / state.camera.zoom,
      y: (rect.height / 2 - state.camera.y) / state.camera.zoom,
    };
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nextLayerName(type, customLabel) {
    layerCounters[type] = (layerCounters[type] || 0) + 1;
    const labels = {
      text: t("layerText"),
      image: t("layerImage"),
      shape: customLabel || t("layerShape"),
      mindmap: t("layerMindmap"),
      file: customLabel || t("layerFile"),
      drawing: t("layerDrawing"),
      link: customLabel || t("layerLink"),
    };
    return `${labels[type] || t("layerShape")} ${layerCounters[type]}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ===========================
  // HISTORY (UNDO / REDO)
  // ===========================
  function pushHistory() {
    const snapshot = deepClone({ layers: state.layers, items: state.items });
    if (historyIndex < history.length - 1) {
      history = history.slice(0, historyIndex + 1);
    }
    history.push(snapshot);
    if (history.length > MAX_HISTORY) {
      history.shift();
    } else {
      historyIndex++;
    }
    updateUndoRedoButtons();
  }

  function undo() {
    if (historyIndex <= 0) return;
    historyIndex--;
    const snap = deepClone(history[historyIndex]);
    state.layers = snap.layers;
    state.items = snap.items;
    if (selectedId && !getItem(selectedId)) selectedId = null;
    editingId = null;
    renderAll();
    scheduleSave();
    updateUndoRedoButtons();
    showToast(t("undoToast"));
  }

  function redo() {
    if (historyIndex >= history.length - 1) return;
    historyIndex++;
    const snap = deepClone(history[historyIndex]);
    state.layers = snap.layers;
    state.items = snap.items;
    if (selectedId && !getItem(selectedId)) selectedId = null;
    editingId = null;
    renderAll();
    scheduleSave();
    updateUndoRedoButtons();
    showToast(t("redoToast"));
  }

  function updateUndoRedoButtons() {
    document.getElementById("btn-undo").disabled = historyIndex <= 0;
    document.getElementById("btn-redo").disabled = historyIndex >= history.length - 1;
  }

  // ===========================
  // PERSISTENCE (IndexedDB + localStorage fallback)
  // ===========================
  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("IndexedDB unavailable"));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function syncCurrentCanvasToList() {
    const cur = canvases.find((c) => c.id === activeCanvasId);
    if (!cur) return;
    cur.camera = { ...state.camera };
    cur.layers = state.layers;
    cur.items = state.items;
    cur.layerCounters = { ...layerCounters };
  }

  function renderCanvasSwitcher() {
    if (activeCanvasNameInput && document.activeElement !== activeCanvasNameInput) {
      activeCanvasNameInput.value = getDisplayProjectName();
    }
    if (activeCanvasNameInput) {
      activeCanvasNameInput.title = t("renameCanvasTitle");
    }
    const countText = `${canvases.length}/${MAX_CANVASES}`;
    if (canvasesCountEl) canvasesCountEl.textContent = countText;
    if (canvasesLimitEl) canvasesLimitEl.textContent = countText;

    if (!canvasListEl) return;
    canvasListEl.innerHTML = "";
    canvases.forEach((cv) => {
      const row = document.createElement("div");
      row.className = "canvas-row" + (cv.id === activeCanvasId ? " active" : "");

      const dot = document.createElement("span");
      dot.className = "canvas-row-dot";
      row.appendChild(dot);

      const nameSpan = document.createElement("span");
      nameSpan.className = "canvas-row-name";
      nameSpan.textContent = cv.name;
      nameSpan.title = t("dblRenameLayer");
      row.appendChild(nameSpan);

      nameSpan.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        const input = document.createElement("input");
        input.className = "layer-name-input";
        input.value = cv.name;
        nameSpan.replaceWith(input);
        input.focus();
        input.select();
        const done = () => {
          cv.name = input.value.trim() || cv.name;
          renderCanvasSwitcher();
          scheduleSave();
        };
        input.addEventListener("blur", done, { once: true });
        input.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") input.blur();
        });
      });

      if (canvases.length > 1) {
        const delBtn = document.createElement("button");
        delBtn.className = "canvas-row-del";
        delBtn.type = "button";
        delBtn.textContent = "×";
        delBtn.title = t("deleteCanvasConfirm");
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          deleteCanvas(cv.id);
        });
        row.appendChild(delBtn);
      }

      row.addEventListener("click", () => {
        if (cv.id !== activeCanvasId) switchCanvas(cv.id);
        canvasesPopover?.classList.add("hidden");
      });

      canvasListEl.appendChild(row);
    });

    if (btnAddCanvas) {
      btnAddCanvas.disabled = canvases.length >= MAX_CANVASES;
      btnAddCanvas.title = t("newCanvasTitle");
    }
  }

  function switchCanvas(id) {
    const target = canvases.find((c) => c.id === id);
    if (!target) return;
    syncCurrentCanvasToList();
    activeCanvasId = target.id;
    state.camera = target.camera || { x: viewport.clientWidth / 2, y: viewport.clientHeight / 2, zoom: 1 };
    state.layers = target.layers || [];
    state.items = target.items || [];
    layerCounters = target.layerCounters || { text: 0, image: 0, shape: 0, mindmap: 0, file: 0, drawing: 0, link: 0 };
    selectedId = null;
    editingId = null;
    history = [];
    historyIndex = -1;
    pushHistory();
    renderAll();
    renderCanvasSwitcher();
    scheduleSave();
  }

  function addCanvas() {
    if (canvases.length >= MAX_CANVASES) {
      showToast(t("maxCanvasesToast"));
      return;
    }
    syncCurrentCanvasToList();
    const rect = viewport.getBoundingClientRect();
    const newCv = {
      id: uid("canvas"),
      name: `${t("canvasNameDefault")} ${canvases.length + 1}`,
      camera: { x: rect.width / 2, y: rect.height / 2, zoom: 1 },
      layers: [],
      items: [],
      layerCounters: { text: 0, image: 0, shape: 0, mindmap: 0, file: 0, drawing: 0, link: 0 },
    };
    canvases.push(newCv);
    switchCanvas(newCv.id);
  }

  function deleteCanvas(id) {
    if (canvases.length <= 1) return;
    const idx = canvases.findIndex((c) => c.id === id);
    if (idx < 0) return;
    canvases.splice(idx, 1);
    if (activeCanvasId === id) {
      const next = canvases[Math.max(0, idx - 1)];
      activeCanvasId = next.id;
      state.camera = next.camera || { x: viewport.clientWidth / 2, y: viewport.clientHeight / 2, zoom: 1 };
      state.layers = next.layers || [];
      state.items = next.items || [];
      layerCounters = next.layerCounters || { text: 0, image: 0, shape: 0, mindmap: 0, file: 0, drawing: 0, link: 0 };
      selectedId = null;
      editingId = null;
      history = [];
      historyIndex = -1;
      pushHistory();
      renderAll();
    }
    renderCanvasSwitcher();
    scheduleSave();
  }

  function applyLanguage(lang) {
    currentLang = lang === "sk" ? "sk" : "en";
    localStorage.setItem(LANG_KEY, currentLang);
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");
    if (langLabel) langLabel.textContent = currentLang.toUpperCase();
    if (langLabelTop) langLabelTop.textContent = currentLang.toUpperCase();

    const setTxt = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    };
    setTxt("brand-name", "brandName");
    setTxt("drop-overlay-text", "dropText");
    setTxt("lbl-export", "export");
    setTxt("lbl-export-png", "exportPng");
    setTxt("lbl-export-json", "exportJson");
    setTxt("lbl-import-json", "importJson");
    setTxt("lbl-clear-canvas", "clearCanvas");
    setTxt("lbl-layers", "layers");
    setTxt("lbl-layers-title", "layers");
    setTxt("lbl-layers-hint", "layersHint");
    setTxt("lbl-trash-title", "trashTitle");
    setTxt("btn-empty-trash", "trashEmptyBtn");
    setTxt("lbl-trash-note", "trashNote");
    // Bottom dock buttons & hidden popovers
    setTxt("lbl-tool-select", "toolSelect");
    setTxt("lbl-tool-pan", "toolPan");
    setTxt("lbl-tool-text", "toolText");
    setTxt("lbl-tool-image", "toolImage");
    setTxt("lbl-tool-shape", "toolShape");
    setTxt("lbl-tool-mindmap", "toolMindmap");
    setTxt("lbl-tool-file", "toolFile");
    setTxt("lbl-tool-draw", "toolDraw");
    setTxt("lbl-tool-link", "toolLink");
    setTxt("lbl-tool-trash", "toolTrash");
    setTxt("lbl-shape-title", "shapeTitle");
    setTxt("lbl-shape-rect", "shapeRect");
    setTxt("lbl-shape-circle", "shapeCircle");
    setTxt("lbl-shape-triangle", "shapeTriangle");
    setTxt("lbl-shape-diamond", "shapeDiamond");
    setTxt("lbl-shape-star", "shapeStar");
    setTxt("lbl-shape-sticky", "shapeSticky");
    setTxt("lbl-shape-arrow", "shapeArrow");
    setTxt("lbl-draw-title", "drawTitle");
    setTxt("lbl-draw-pen1", "drawPen1");
    setTxt("lbl-draw-pen2", "drawPen2");
    setTxt("lbl-draw-eraser", "drawEraser");
    setTxt("lbl-draw-laser", "drawLaser");
    setTxt("lbl-draw-width", "drawWidth");
    setTxt("lbl-eraser-size", "eraserSize");
    setTxt("lbl-eraser-hint", "eraserHint");
    setTxt("lbl-laser-duration", "laserDuration");
    setTxt("lbl-laser-hint", "laserHint");
    setTxt("lbl-link-title", "linkTitle");
    setTxt("link-submit-btn", "linkAddBtn");
    setTxt("lbl-link-hint", "linkHint");
    setTxt("lbl-canvases-btn", "canvasesBtn");
    setTxt("lbl-canvases-title", "canvasesTitle");
    setTxt("lbl-new-canvas", "newCanvasBtn");
    setTxt("lbl-mobile-tools", "mobileTools");
    setTxt("lbl-tools-title", "mobileTools");
    setTxt("lbl-zoom-title", "zoomTitle");
    setTxt("lbl-fit-content", "fitContent");
    setTxt("lbl-lang-switch", "langSwitch");
    const themeLbl = document.getElementById("lbl-theme-mode");
    if (themeLbl) {
      themeLbl.textContent = document.body.classList.contains("dark-mode") ? t("lightMode") : t("darkMode");
    }
    setSaveIndicator("saved", t("saved"));
    updatePanSelectButton();
    renderLayersPanel();
    renderTrash();
    renderCanvasSwitcher();
  }

  async function saveToStorage() {
    syncCurrentCanvasToList();
    const payload = {
      version: 2,
      savedAt: Date.now(),
      projectName,
      activeCanvasId,
      canvases,
    };
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).put(payload, DB_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
      setSaveIndicator("saved", t("saved"));
    } catch {
      try {
        localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(payload));
        setSaveIndicator("saved", t("saved"));
      } catch {
        setSaveIndicator("saved", t("storageFull"));
      }
    }
  }

  async function loadFromStorage() {
    const valid = (data) =>
      data &&
      ((data.version === 2 && Array.isArray(data.canvases) && data.canvases.length > 0) ||
        (Array.isArray(data.items) && Array.isArray(data.layers)));

    try {
      const db = await openDB();
      const data = await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, "readonly");
        const req = tx.objectStore(DB_STORE).get(DB_KEY);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      db.close();
      if (valid(data)) return data;
    } catch {
      // Fallback to localStorage
    }
    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (valid(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return null;
  }

  function setSaveIndicator(status, text) {
    saveStatus.classList.toggle("saving", status === "saving");
    saveStatusText.textContent = text;
  }

  function scheduleSave() {
    setSaveIndicator("saving", t("saving"));
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveToStorage();
    }, 350);
  }

  // ===========================
  // CAMERA & DOT GRID
  // ===========================
  function updateCameraTransform() {
    const { x, y, zoom } = state.camera;
    world.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${zoom})`;
    selOverlay.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${zoom})`;

    // Dynamic dot grid that stays crisp across zoom levels
    let step = GRID_STEP * zoom;
    let multiplier = 1;
    while (step < 14) {
      step *= 2;
      multiplier *= 2;
    }
    while (step > 96) {
      step /= 2;
      multiplier /= 2;
    }
    const dotSize = clamp(1.15 * Math.sqrt(zoom * multiplier), 0.9, 2.1);
    const bgX = ((x % step) + step) % step;
    const bgY = ((y % step) + step) % step;

    const dotColor = document.body.classList.contains("dark-mode") ? "rgba(226, 232, 240, 0.55)" : "#18181b";
    gridBg.style.backgroundImage = `radial-gradient(circle, ${dotColor} ${dotSize}px, transparent ${dotSize + 0.35}px)`;
    gridBg.style.backgroundSize = `${step}px ${step}px`;
    gridBg.style.backgroundPosition = `${bgX}px ${bgY}px`;
    gridBg.style.opacity = clamp(0.28 + zoom * 0.45, 0.25, 0.85);

    const pct = `${Math.round(zoom * 100)}%`;
    if (zoomReadout) zoomReadout.textContent = pct;
    if (zoomDockLbl) zoomDockLbl.textContent = pct;
  }

  function setZoom(newZoom, pivotClientX, pivotClientY) {
    const rect = viewport.getBoundingClientRect();
    const px = pivotClientX !== undefined ? pivotClientX - rect.left : rect.width / 2;
    const py = pivotClientY !== undefined ? pivotClientY - rect.top : rect.height / 2;

    const clamped = clamp(newZoom, MIN_ZOOM, MAX_ZOOM);
    const wx = (px - state.camera.x) / state.camera.zoom;
    const wy = (py - state.camera.y) / state.camera.zoom;

    state.camera.zoom = clamped;
    state.camera.x = clamp(px - wx * clamped, -WORLD_LIMIT, WORLD_LIMIT);
    state.camera.y = clamp(py - wy * clamped, -WORLD_LIMIT, WORLD_LIMIT);
    updateCameraTransform();
    scheduleSave();
  }

  function fitToContent() {
    const visibleItems = state.items.filter(isItemVisible);
    if (visibleItems.length === 0) {
      const rect = viewport.getBoundingClientRect();
      state.camera = { x: rect.width / 2, y: rect.height / 2, zoom: 1 };
      updateCameraTransform();
      scheduleSave();
      return;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const it of visibleItems) {
      minX = Math.min(minX, it.x);
      minY = Math.min(minY, it.y);
      maxX = Math.max(maxX, it.x + it.w);
      maxY = Math.max(maxY, it.y + it.h);
    }
    const pad = 90;
    const rect = viewport.getBoundingClientRect();
    const cw = Math.max(100, maxX - minX + pad * 2);
    const ch = Math.max(100, maxY - minY + pad * 2);
    const zoom = clamp(Math.min(rect.width / cw, rect.height / ch), MIN_ZOOM, 1.8);
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    state.camera.zoom = zoom;
    state.camera.x = rect.width / 2 - centerX * zoom;
    state.camera.y = rect.height / 2 - centerY * zoom;
    updateCameraTransform();
    scheduleSave();
  }

  // ===========================
  // ITEM & LAYER CREATION
  // ===========================
  function createItemWithLayer(itemProps, layerName) {
    const layer = {
      id: uid("layer"),
      name: layerName || nextLayerName(itemProps.type),
      visible: true,
      locked: false,
    };
    const item = {
      id: uid("item"),
      layerId: layer.id,
      rotation: 0,
      locked: false,
      ...itemProps,
    };
    state.layers.push(layer); // new layer always on top
    state.items.push(item);
    selectedId = item.id;
    pushHistory();
    renderAll();
    scheduleSave();
    return item;
  }

  function addTextItem(pos) {
    const c = pos || getViewportCenterWorld();
    const isDark = document.body.classList.contains("dark-mode");
    const item = createItemWithLayer({
      type: "text",
      x: c.x - 130,
      y: c.y - 42,
      w: 260,
      h: 84,
      text: t("defaultText"),
      fontSize: 22,
      fontFamily: "Inter, sans-serif",
      fontWeight: "600",
      fontStyle: "normal",
      textDecoration: "none",
      textAlign: "left",
      color: isDark ? "#f8fafc" : "#0f172a",
      autoColor: true,
      bgColor: "transparent",
    });
    focusEditItem(item.id);
  }

  function addShapeItem(shapeType, pos) {
    const preset = SHAPE_PRESETS[shapeType] || SHAPE_PRESETS.rect;
    const c = pos || getViewportCenterWorld();
    createItemWithLayer(
      {
        type: "shape",
        shapeType,
        x: c.x - preset.w / 2,
        y: c.y - preset.h / 2,
        w: preset.w,
        h: preset.h,
        fill: preset.fill,
        stroke: preset.stroke,
        strokeWidth: shapeType === "arrow" ? 4 : 2.5,
        borderRadius: preset.borderRadius ?? (shapeType === "rect" ? 0 : undefined),
        text: shapeType === "sticky" ? t("defaultSticky") : preset.text,
        color: "#0f172a",
        fontSize: 16,
      },
      nextLayerName("shape", t(`shape${shapeType.charAt(0).toUpperCase()}${shapeType.slice(1)}`))
    );
  }

  function addMindmapItem(pos) {
    const c = pos || getViewportCenterWorld();
    const rootId = uid("mm");
    createItemWithLayer({
      type: "mindmap",
      x: c.x - 270,
      y: c.y - 165,
      w: 540,
      h: 330,
      accent: "#2563eb",
      nodes: [
        { id: rootId, parentId: null, text: t("mmRoot"), x: 140, y: 165 },
        { id: uid("mm"), parentId: rootId, text: `${t("mmIdea")} 1`, x: 390, y: 78 },
        { id: uid("mm"), parentId: rootId, text: `${t("mmIdea")} 2`, x: 400, y: 165 },
        { id: uid("mm"), parentId: rootId, text: `${t("mmIdea")} 3`, x: 390, y: 252 },
      ],
    });
  }

  function addImageFromFile(file, dropPos) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const maxSide = 420;
        let w = img.naturalWidth || 300;
        let h = img.naturalHeight || 220;
        if (w > maxSide || h > maxSide) {
          const ratio = Math.min(maxSide / w, maxSide / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const c = dropPos || getViewportCenterWorld();
        createItemWithLayer(
          {
            type: "image",
            x: c.x - w / 2,
            y: c.y - h / 2,
            w,
            h,
            src: dataUrl,
            name: file.name || "Obrázok",
            borderRadius: 10,
            opacity: 1,
          },
          file.name ? file.name.slice(0, 22) : nextLayerName("image")
        );
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  function addFileAttachment(file, dropPos) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const c = dropPos || getViewportCenterWorld();
      createItemWithLayer(
        {
          type: "file",
          x: c.x - 135,
          y: c.y - 42,
          w: 270,
          h: 84,
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type || "application/octet-stream",
          dataUrl: reader.result,
        },
        file.name.slice(0, 22)
      );
    };
    reader.readAsDataURL(file);
  }

  // ===========================
  // RENDERING
  // ===========================
  function renderAll() {
    renderWorld();
    renderSelectionOverlay();
    renderContextBar();
    renderLayersPanel();
    updateCameraTransform();
  }

  function getShapeSVG(item) {
    const { shapeType, fill, stroke, strokeWidth = 2.5 } = item;
    const sw = strokeWidth;
    switch (shapeType) {
      case "roundRect":
        return `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect x="2" y="2" width="96" height="96" rx="18" ry="18" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" vector-effect="non-scaling-stroke"/>
        </svg>`;
      case "circle":
        return `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <ellipse cx="50" cy="50" rx="47" ry="47" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" vector-effect="non-scaling-stroke"/>
        </svg>`;
      case "triangle":
        return `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points="50,4 97,96 3,96" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </svg>`;
      case "diamond":
        return `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points="50,3 97,50 50,97 3,50" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </svg>`;
      case "star":
        return `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points="50,3 63,34 97,37 71,59 79,93 50,75 21,93 29,59 3,37 37,34" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </svg>`;
      case "sticky":
        return `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M1,1 L99,1 L99,80 L80,99 L1,99 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
          <path d="M80,80 L99,80 L80,99 Z" fill="rgba(0,0,0,0.08)" stroke="${stroke}" stroke-width="1" vector-effect="non-scaling-stroke"/>
        </svg>`;
      case "arrow":
        return `<svg viewBox="0 0 100 40" preserveAspectRatio="none">
          <line x1="3" y1="20" x2="90" y2="20" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
          <polyline points="74,8 94,20 74,32" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </svg>`;
      case "rect":
      default: {
        const r = Math.max(0, Math.min(item.borderRadius ?? 0, Math.min(item.w, item.h) / 2));
        return `<svg viewBox="0 0 ${Math.max(1, item.w)} ${Math.max(1, item.h)}" preserveAspectRatio="none">
          <rect x="2" y="2" width="${Math.max(1, item.w - 4)}" height="${Math.max(1, item.h - 4)}" rx="${r}" ry="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" vector-effect="non-scaling-stroke"/>
        </svg>`;
      }
    }
  }

  function fileBadgeInfo(name = "", mime = "") {
    const ext = (name.split(".").pop() || "").toLowerCase();
    if (ext === "pdf" || mime.includes("pdf")) return { label: "PDF", cls: "pdf" };
    if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext) || mime.startsWith("image/")) return { label: ext || "IMG", cls: "img" };
    if (["zip", "rar", "7z", "tar", "gz"].includes(ext)) return { label: ext || "ZIP", cls: "zip" };
    if (["js", "ts", "html", "css", "json", "py", "java", "cpp"].includes(ext)) return { label: ext || "CODE", cls: "code" };
    return { label: (ext || "FILE").slice(0, 4), cls: "doc" };
  }

  function buildMindmapInner(el, item) {
    const wrap = document.createElement("div");
    wrap.className = "item-mindmap-inner";
    wrap.style.setProperty("--mm-color", item.accent || "#2563eb");

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "mindmap-svg");

    const nodeMap = new Map(item.nodes.map((n) => [n.id, n]));
    for (const node of item.nodes) {
      if (!node.parentId) continue;
      const parent = nodeMap.get(node.parentId);
      if (!parent) continue;
      const path = document.createElementNS(svgNS, "path");
      const dx = (node.x - parent.x) * 0.5;
      const d = `M ${parent.x} ${parent.y} C ${parent.x + dx} ${parent.y}, ${node.x - dx} ${node.y}, ${node.x} ${node.y}`;
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", item.accent || "#2563eb");
      path.setAttribute("stroke-width", "2.6");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("opacity", "0.75");
      svg.appendChild(path);
    }
    wrap.appendChild(svg);

    for (const node of item.nodes) {
      const nodeEl = document.createElement("div");
      nodeEl.className = "mm-node" + (node.parentId === null ? " root" : "");
      nodeEl.style.left = `${node.x}px`;
      nodeEl.style.top = `${node.y}px`;
      nodeEl.dataset.nodeId = node.id;

      const textEl = document.createElement("div");
      textEl.className = "mm-node-text";
      textEl.textContent = node.text;
      nodeEl.appendChild(textEl);

      // Node actions (+ add child, × delete if not root)
      const actions = document.createElement("div");
      actions.className = "mm-node-actions";

      const addBtn = document.createElement("button");
      addBtn.className = "mm-act-btn add";
      addBtn.title = "Pridať vetvu";
      addBtn.textContent = "+";
      addBtn.addEventListener("pointerdown", (e) => e.stopPropagation());
      addBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (isItemLocked(item)) return showToast("Položka je uzamknutá");
        addMindmapBranch(item, node);
      });
      actions.appendChild(addBtn);

      if (node.parentId !== null) {
        const delBtn = document.createElement("button");
        delBtn.className = "mm-act-btn del";
        delBtn.title = "Zmazať vetvu";
        delBtn.textContent = "×";
        delBtn.addEventListener("pointerdown", (e) => e.stopPropagation());
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (isItemLocked(item)) return showToast("Položka je uzamknutá");
          removeMindmapBranch(item, node.id);
        });
        actions.appendChild(delBtn);
      }
      nodeEl.appendChild(actions);

      // Drag node within mindmap
      nodeEl.addEventListener("pointerdown", (e) => {
        if (activeTool === "hand" || isSpaceDown) return;
        if (nodeEl.classList.contains("editing")) {
          e.stopPropagation();
          return;
        }
        if (isItemLocked(item)) return;
        e.stopPropagation();
        selectedId = item.id;
        renderSelectionOverlay();
        renderContextBar();
        renderLayersPanel();

        const startX = e.clientX;
        const startY = e.clientY;
        const origNX = node.x;
        const origNY = node.y;
        let moved = false;

        const onMove = (ev) => {
          const dx = (ev.clientX - startX) / state.camera.zoom;
          const dy = (ev.clientY - startY) / state.camera.zoom;
          if (Math.hypot(dx, dy) > 2) moved = true;
          // Rotate delta into item local space
          const rad = (-(item.rotation || 0) * Math.PI) / 180;
          const ldx = dx * Math.cos(rad) - dy * Math.sin(rad);
          const ldy = dx * Math.sin(rad) + dy * Math.cos(rad);
          node.x = Math.round(origNX + ldx);
          node.y = Math.round(origNY + ldy);
          renderWorld();
          renderSelectionOverlay();
        };
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          if (moved) {
            pushHistory();
            scheduleSave();
          }
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });

      // Double-click to edit node text
      nodeEl.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        if (isItemLocked(item)) return;
        nodeEl.classList.add("editing");
        textEl.contentEditable = "true";
        textEl.focus();
        const range = document.createRange();
        range.selectNodeContents(textEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);

        const finish = () => {
          textEl.contentEditable = "false";
          nodeEl.classList.remove("editing");
          node.text = textEl.innerText.trim() || "Vetva";
          textEl.textContent = node.text;
          pushHistory();
          scheduleSave();
        };
        textEl.addEventListener("blur", finish, { once: true });
        textEl.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" && !ev.shiftKey) {
            ev.preventDefault();
            textEl.blur();
          }
        });
      });

      wrap.appendChild(nodeEl);
    }

    el.appendChild(wrap);
  }

  function addMindmapBranch(item, parentNode) {
    const siblings = item.nodes.filter((n) => n.parentId === parentNode.id);
    const offsetY = (siblings.length - 0.5) * 68;
    const newNode = {
      id: uid("mm"),
      parentId: parentNode.id,
      text: "Nová vetva",
      x: clamp(parentNode.x + 170, 55, item.w - 55),
      y: clamp(parentNode.y + offsetY + 24, 36, item.h - 36),
    };
    item.nodes.push(newNode);
    pushHistory();
    renderWorld();
    scheduleSave();
  }

  function removeMindmapBranch(item, nodeId) {
    const toRemove = new Set([nodeId]);
    let changed = true;
    while (changed) {
      changed = false;
      for (const n of item.nodes) {
        if (n.parentId && toRemove.has(n.parentId) && !toRemove.has(n.id)) {
          toRemove.add(n.id);
          changed = true;
        }
      }
    }
    item.nodes = item.nodes.filter((n) => !toRemove.has(n.id));
    pushHistory();
    renderWorld();
    scheduleSave();
  }

  function renderWorld() {
    world.innerHTML = "";
    const layerOrder = new Map(state.layers.map((l, idx) => [l.id, idx]));

    const sortedItems = [...state.items].sort(
      (a, b) => (layerOrder.get(a.layerId) ?? 0) - (layerOrder.get(b.layerId) ?? 0)
    );

    for (const item of sortedItems) {
      const layer = getLayer(item.layerId);
      const locked = isItemLocked(item);
      const visible = layer ? layer.visible !== false : true;

      const el = document.createElement("div");
      el.className = "canvas-item";
      el.dataset.id = item.id;
      if (item.id === selectedId) el.classList.add("is-selected");
      if (locked) el.classList.add("locked");
      if (!visible) el.classList.add("hidden-layer");
      if (item.id === editingId) el.classList.add("is-editing");

      el.style.width = `${item.w}px`;
      el.style.height = `${item.h}px`;
      el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rotation || 0}deg)`;
      el.style.zIndex = String((layerOrder.get(item.layerId) ?? 0) + 1);

      if (item.type === "text") {
        const inner = document.createElement("div");
        const isDark = document.body.classList.contains("dark-mode");
        const usesAuto = item.autoColor === true || (!item.bgColor || item.bgColor === "transparent") && (!item.color || item.color.toLowerCase() === "#0f172a");
        inner.className = "item-text-inner" + (usesAuto ? " auto-color" : "");
        inner.style.fontSize = `${item.fontSize || 20}px`;
        inner.style.fontFamily = item.fontFamily || "Inter, sans-serif";
        inner.style.fontWeight = item.fontWeight || "500";
        inner.style.fontStyle = item.fontStyle || "normal";
        inner.style.textDecoration = item.textDecoration || "none";
        inner.style.textAlign = item.textAlign || "left";
        inner.style.color = usesAuto ? (isDark ? "#f8fafc" : "#0f172a") : (item.color || "#0f172a");
        inner.style.backgroundColor = item.bgColor || "transparent";
        inner.textContent = item.text || "";
        inner.contentEditable = item.id === editingId ? "true" : "false";
        if (item.id === editingId) {
          inner.addEventListener("input", () => {
            item.text = inner.innerText;
            scheduleSave();
          });
          inner.addEventListener("blur", () => {
            editingId = null;
            inner.contentEditable = "false";
            el.classList.remove("is-editing");
            pushHistory();
            scheduleSave();
          });
        }
        el.appendChild(inner);
      } else if (item.type === "image") {
        const inner = document.createElement("div");
        inner.className = "item-image-inner";
        inner.style.borderRadius = `${item.borderRadius ?? 10}px`;
        inner.style.opacity = String(item.opacity ?? 1);
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.name || "Obrázok";
        img.draggable = false;
        inner.appendChild(img);
        el.appendChild(inner);
      } else if (item.type === "shape") {
        const inner = document.createElement("div");
        inner.className = "item-shape-inner" + (item.shapeType === "sticky" ? " is-sticky" : "");
        inner.innerHTML = getShapeSVG(item);
        const label = document.createElement("div");
        label.className = "shape-label";
        label.style.color = item.color || "#0f172a";
        label.style.fontSize = `${item.fontSize || 16}px`;
        label.textContent = item.text || "";
        label.contentEditable = item.id === editingId ? "true" : "false";
        if (item.id === editingId) {
          label.addEventListener("input", () => {
            item.text = label.innerText;
            scheduleSave();
          });
          label.addEventListener("blur", () => {
            editingId = null;
            label.contentEditable = "false";
            el.classList.remove("is-editing");
            pushHistory();
            scheduleSave();
          });
        }
        inner.appendChild(label);
        el.appendChild(inner);
      } else if (item.type === "file") {
        const badge = fileBadgeInfo(item.fileName, item.fileType);
        const inner = document.createElement("div");
        inner.className = "item-file-inner";
        inner.innerHTML = `
          <div class="file-icon-box ${badge.cls}">${escapeHtml(badge.label)}</div>
          <div class="file-meta">
            <div class="file-name" title="${escapeHtml(item.fileName)}">${escapeHtml(item.fileName)}</div>
            <div class="file-size">${escapeHtml(formatBytes(item.fileSize))}</div>
          </div>
          <button class="file-download-btn" title="Stiahnuť súbor">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </button>
        `;
        const dlBtn = inner.querySelector(".file-download-btn");
        dlBtn.addEventListener("pointerdown", (e) => e.stopPropagation());
        dlBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (!item.dataUrl) return;
          const a = document.createElement("a");
          a.href = item.dataUrl;
          a.download = item.fileName || "subor";
          a.click();
        });
        el.appendChild(inner);
      } else if (item.type === "mindmap") {
        buildMindmapInner(el, item);
      } else if (item.type === "drawing") {
        const inner = document.createElement("div");
        inner.className = "item-drawing-inner";
        const vbW = Math.max(1, item.origW || item.w);
        const vbH = Math.max(1, item.origH || item.h);
        const d = buildPathD(item.points || []);
        inner.innerHTML = `<svg viewBox="0 0 ${vbW} ${vbH}" preserveAspectRatio="none">
          <path d="${d}" fill="none" stroke="${escapeHtml(item.stroke || "#0f172a")}" stroke-width="${item.strokeWidth || 4}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </svg>`;
        el.appendChild(inner);
      } else if (item.type === "link") {
        const inner = document.createElement("div");
        inner.className = "item-link-inner";
        const domain = item.domain || getDomainFromUrl(item.url);
        const faviconUrl = item.favicon || `https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(domain)}`;
        const imgHtml = item.image
          ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title || domain)}" draggable="false" />`
          : `<div class="link-preview-placeholder">
              <img src="${escapeHtml(faviconUrl)}" alt="" style="width:28px;height:28px;border-radius:6px;object-fit:contain;" />
              <span>${escapeHtml(domain)}</span>
            </div>`;
        inner.innerHTML = `
          <div class="link-preview-img-wrap">${imgHtml}</div>
          <div class="link-preview-body">
            <a class="link-preview-title" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(item.url)}">${escapeHtml(item.title || domain)}</a>
            ${item.description ? `<div class="link-preview-desc">${escapeHtml(item.description)}</div>` : ""}
            <div class="link-preview-footer">
              <img class="link-preview-favicon" src="${escapeHtml(faviconUrl)}" alt="" onerror="this.style.display='none'" />
              <span class="link-preview-domain">${escapeHtml(domain)}</span>
            </div>
          </div>
        `;
        const linkAnchor = inner.querySelector(".link-preview-title");
        if (linkAnchor) {
          linkAnchor.addEventListener("pointerdown", (e) => e.stopPropagation());
        }
        el.appendChild(inner);
      }

      if (locked) {
        const lockPill = document.createElement("div");
        lockPill.className = "item-lock-pill";
        lockPill.title = "Uzamknuté";
        lockPill.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4">
          <rect x="4" y="11" width="16" height="10" rx="2"/>
          <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
        </svg>`;
        el.appendChild(lockPill);
      }

      // Pointer interactions
      el.addEventListener("pointerdown", (e) => onItemPointerDown(e, item));
      el.addEventListener("dblclick", (e) => onItemDoubleClick(e, item));

      world.appendChild(el);
    }
  }

  function focusEditItem(id) {
    const item = getItem(id);
    if (!item || isItemLocked(item)) return;
    if (item.type !== "text" && item.type !== "shape") return;
    editingId = id;
    renderWorld();
    const el = world.querySelector(`.canvas-item[data-id="${id}"]`);
    if (!el) return;
    const editable = el.querySelector(item.type === "text" ? ".item-text-inner" : ".shape-label");
    if (!editable) return;
    editable.focus();
    const range = document.createRange();
    range.selectNodeContents(editable);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function renderSelectionOverlay() {
    const item = selectedId ? getItem(selectedId) : null;
    if (!item || !isItemVisible(item) || editingId === item.id) {
      selOverlay.classList.add("hidden");
      return;
    }
    const locked = isItemLocked(item);
    selOverlay.classList.remove("hidden");
    selBox.classList.toggle("locked", locked);
    selBox.style.width = `${item.w}px`;
    selBox.style.height = `${item.h}px`;
    selBox.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rotation || 0}deg)`;
    selBadge.textContent = `${Math.round(item.rotation || 0)}°`;

    const lockBtn = document.getElementById("sel-act-lock");
    const lockShackle = document.getElementById("sel-lock-shackle");
    if (lockBtn) {
      lockBtn.classList.toggle("active", locked);
      lockBtn.title = locked ? t("ctxUnlock") : t("ctxLock");
    }
    if (lockShackle) {
      lockShackle.setAttribute("d", locked ? "M8 11V7a4 4 0 0 1 8 0v4" : "M8 11V7a4 4 0 0 1 7.8-1");
    }
  }

  // Bind quick action buttons on selection box (Duplicate, Lock, Delete)
  const selQuickActions = document.getElementById("sel-quick-actions");
  if (selQuickActions) {
    selQuickActions.addEventListener("pointerdown", (e) => e.stopPropagation());
    document.getElementById("sel-act-dup")?.addEventListener("click", (e) => {
      e.stopPropagation();
      duplicateSelected();
    });
    document.getElementById("sel-act-lock")?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLockSelected();
    });
    document.getElementById("sel-act-del")?.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteSelected();
    });
  }

  // ===========================
  // CONTEXTUAL TOOLBAR (Type-specific formatting only; no rotation/dup/lock/del)
  // ===========================
  function removeBgChoicePopover() {
    document.getElementById("bg-choice-popover")?.remove();
  }

  function renderContextBar() {
    removeBgChoicePopover();
    const item = selectedId ? getItem(selectedId) : null;
    if (!item) {
      contextBar.classList.add("hidden");
      contextBar.innerHTML = "";
      return;
    }
    const parts = [];

    if (item.type === "text") {
      const hasBg = item.bgColor && item.bgColor !== "transparent";
      const bgPreviewStyle = hasBg
        ? `background:${normalizeHex(item.bgColor, "#ffffff")}`
        : `background:linear-gradient(135deg,#fff 45%,#ef4444 45%,#ef4444 55%,#fff 55%)`;
      parts.push(`
        <select class="ctx-select" id="ctx-font">
          <option value="Inter, sans-serif" ${item.fontFamily?.includes("Inter") ? "selected" : ""}>Sans</option>
          <option value="Georgia, serif" ${item.fontFamily?.includes("Georgia") ? "selected" : ""}>Serif</option>
          <option value="'JetBrains Mono', monospace" ${item.fontFamily?.includes("Mono") ? "selected" : ""}>Mono</option>
        </select>
        <input class="ctx-num" id="ctx-fontsize" type="number" min="10" max="140" value="${item.fontSize || 20}" />
        <button class="ctx-btn ${item.fontWeight === "700" ? "active" : ""}" id="ctx-bold"><b>B</b></button>
        <button class="ctx-btn ${item.fontStyle === "italic" ? "active" : ""}" id="ctx-italic"><i>I</i></button>
        <button class="ctx-btn ${item.textDecoration === "underline" ? "active" : ""}" id="ctx-underline"><u>U</u></button>
        <button class="ctx-btn" id="ctx-align">${item.textAlign === "center" ? "≡" : item.textAlign === "right" ? "⇶" : "☰"}</button>
        <label class="ctx-color-wrap">
          <input class="ctx-color" id="ctx-color" type="color" value="${normalizeHex(item.color, "#0f172a")}" />
        </label>
        <button class="bg-swatch-btn" id="ctx-bg-trigger" type="button">
          <span class="bg-swatch-preview" style="${bgPreviewStyle}"></span>
          <span>BG</span>
        </button>
      `);
    } else if (item.type === "shape") {
      parts.push(`
        ${item.shapeType !== "arrow" ? `
        <label class="ctx-color-wrap" title="${t("ctxFill")}">
          <span>${t("ctxFill")}</span>
          <input class="ctx-color" id="ctx-fill" type="color" value="${normalizeHex(item.fill, "#dbeafe")}" />
        </label>` : ""}
        <label class="ctx-color-wrap" title="${t("ctxStroke")}">
          <span>${t("ctxStroke")}</span>
          <input class="ctx-color" id="ctx-stroke" type="color" value="${normalizeHex(item.stroke, "#2563eb")}" />
        </label>
        ${item.shapeType === "rect" || item.shapeType === "roundRect" ? `
        <label class="ctx-color-wrap">
          <span>R</span>
          <input class="ctx-num" id="ctx-shape-radius" type="number" min="0" max="120" value="${item.borderRadius ?? (item.shapeType === "roundRect" ? 18 : 0)}" />
        </label>` : ""}
        <label class="ctx-color-wrap">
          <span>A</span>
          <input class="ctx-color" id="ctx-color" type="color" value="${normalizeHex(item.color, "#0f172a")}" />
        </label>
      `);
    } else if (item.type === "image") {
      parts.push(`
        <label class="ctx-color-wrap" title="${t("ctxOpacity")}">
          <span>${t("ctxOpacity")}</span>
          <input type="range" id="ctx-opacity" min="0.1" max="1" step="0.05" value="${item.opacity ?? 1}" style="width:68px" />
        </label>
        <label class="ctx-color-wrap">
          <span>R</span>
          <input class="ctx-num" id="ctx-radius" type="number" min="0" max="120" value="${item.borderRadius ?? 10}" />
        </label>
      `);
    } else if (item.type === "mindmap") {
      parts.push(`
        <label class="ctx-color-wrap" title="${t("ctxColor")}">
          <span>${t("ctxColor")}</span>
          <input class="ctx-color" id="ctx-mm-color" type="color" value="${normalizeHex(item.accent, "#2563eb")}" />
        </label>
        <button class="ctx-btn" id="ctx-mm-add-root">${t("ctxAddBranch")}</button>
      `);
    } else if (item.type === "drawing") {
      parts.push(`
        <label class="ctx-color-wrap" title="${t("ctxColor")}">
          <span>${t("ctxColor")}</span>
          <input class="ctx-color" id="ctx-draw-stroke" type="color" value="${normalizeHex(item.stroke, "#0f172a")}" />
        </label>
        <label class="ctx-color-wrap" title="${t("drawWidth")}">
          <span>px</span>
          <input class="ctx-num" id="ctx-draw-width" type="number" min="1" max="40" value="${item.strokeWidth || 4}" />
        </label>
      `);
    } else if (item.type === "link") {
      parts.push(`
        <a class="ctx-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">${t("ctxOpen")}</a>
        <button class="ctx-btn" id="ctx-link-edit">${t("ctxEdit")}</button>
      `);
    }

    if (parts.length === 0) {
      contextBar.classList.add("hidden");
      contextBar.innerHTML = "";
      return;
    }

    contextBar.classList.remove("hidden");
    contextBar.innerHTML = parts.join("");

    // Bind dynamic events
    const bind = (id, ev, fn) => {
      const node = document.getElementById(id);
      if (node) node.addEventListener(ev, fn);
    };

    bind("ctx-font", "change", (e) => { item.fontFamily = e.target.value; commitItemEdit(); });
    bind("ctx-fontsize", "input", (e) => { item.fontSize = clamp(Number(e.target.value) || 16, 10, 140); renderWorld(); scheduleSave(); });
    bind("ctx-bold", "click", () => { item.fontWeight = item.fontWeight === "700" ? "400" : "700"; commitItemEdit(); });
    bind("ctx-italic", "click", () => { item.fontStyle = item.fontStyle === "italic" ? "normal" : "italic"; commitItemEdit(); });
    bind("ctx-underline", "click", () => { item.textDecoration = item.textDecoration === "underline" ? "none" : "underline"; commitItemEdit(); });
    bind("ctx-align", "click", () => {
      const order = ["left", "center", "right"];
      item.textAlign = order[(order.indexOf(item.textAlign || "left") + 1) % 3];
      commitItemEdit();
    });

    bind("ctx-bg-trigger", "click", (e) => {
      e.stopPropagation();
      const existing = document.getElementById("bg-choice-popover");
      if (existing) {
        existing.remove();
        return;
      }
      const pop = document.createElement("div");
      pop.id = "bg-choice-popover";
      pop.className = "bg-choice-popover";
      pop.innerHTML = `
        <button class="bg-opt-btn" id="bg-opt-trans" type="button">∅ ${t("bgTransparent")}</button>
        <label class="bg-opt-btn" style="cursor:pointer">
          <span>${t("bgColorPick")}</span>
          <input class="ctx-color" id="bg-opt-color" type="color" value="${normalizeHex(item.bgColor, "#ffffff")}" />
        </label>
      `;
      pop.addEventListener("pointerdown", (ev) => ev.stopPropagation());
      document.body.appendChild(pop);

      document.getElementById("bg-opt-trans")?.addEventListener("click", () => {
        item.bgColor = "transparent";
        pop.remove();
        commitItemEdit();
      });
      document.getElementById("bg-opt-color")?.addEventListener("input", (ev) => {
        item.bgColor = ev.target.value;
        renderWorld();
        scheduleSave();
      });
      document.getElementById("bg-opt-color")?.addEventListener("change", () => {
        pop.remove();
        commitItemEdit();
      });
    });
    bind("ctx-color", "input", (e) => {
      item.color = e.target.value;
      if (item.type === "text") item.autoColor = false;
      renderWorld();
      scheduleSave();
    });
    bind("ctx-bg", "input", (e) => { item.bgColor = e.target.value; renderWorld(); scheduleSave(); });
    bind("ctx-bg-clear", "click", () => { item.bgColor = "transparent"; commitItemEdit(); });
    bind("ctx-fill", "input", (e) => { item.fill = e.target.value; renderWorld(); scheduleSave(); });
    bind("ctx-stroke", "input", (e) => { item.stroke = e.target.value; renderWorld(); scheduleSave(); });
    bind("ctx-shape-radius", "input", (e) => {
      item.shapeType = "rect";
      item.borderRadius = clamp(Number(e.target.value) || 0, 0, 200);
      renderWorld();
      scheduleSave();
    });
    bind("ctx-opacity", "input", (e) => { item.opacity = Number(e.target.value); renderWorld(); scheduleSave(); });
    bind("ctx-radius", "input", (e) => { item.borderRadius = clamp(Number(e.target.value) || 0, 0, 200); renderWorld(); scheduleSave(); });
    bind("ctx-mm-color", "input", (e) => { item.accent = e.target.value; renderWorld(); scheduleSave(); });
    bind("ctx-mm-add-root", "click", () => {
      if (isItemLocked(item)) return showToast(t("itemLockedToast"));
      const root = item.nodes.find((n) => n.parentId === null) || item.nodes[0];
      if (root) addMindmapBranch(item, root);
    });
    bind("ctx-draw-stroke", "input", (e) => { item.stroke = e.target.value; renderWorld(); scheduleSave(); });
    bind("ctx-draw-width", "input", (e) => { item.strokeWidth = clamp(Number(e.target.value) || 2, 1, 40); renderWorld(); scheduleSave(); });
    bind("ctx-link-edit", "click", () => {
      const nextTitle = prompt(t("promptLinkTitle"), item.title || "");
      if (nextTitle === null) return;
      const nextDesc = prompt(t("promptLinkDesc"), item.description || "");
      if (nextDesc === null) return;
      const nextImg = prompt(t("promptLinkImg"), item.image || "");
      if (nextImg === null) return;
      item.title = nextTitle.trim() || item.domain || item.url;
      item.description = nextDesc.trim();
      item.image = nextImg.trim();
      commitItemEdit();
    });
    bind("ctx-rot", "input", (e) => {
      if (isItemLocked(item)) return;
      item.rotation = Number(e.target.value) || 0;
      renderWorld();
      renderSelectionOverlay();
      scheduleSave();
    });
    bind("ctx-dup", "click", () => duplicateSelected());
    bind("ctx-lock", "click", () => toggleLockSelected());
    bind("ctx-del", "click", () => deleteSelected());
  }

  function commitItemEdit() {
    pushHistory();
    renderAll();
    scheduleSave();
  }

  function normalizeHex(color, fallback = "#000000") {
    if (!color || typeof color !== "string") return fallback;
    if (/^#[0-9a-f]{6}$/i.test(color)) return color;
    return fallback;
  }

  // ===========================
  // LAYERS PANEL
  // ===========================
  function renderLayersPanel() {
    layersCount.textContent = String(state.layers.length);
    if (state.layers.length === 0) {
      layersList.innerHTML = `<div class="layers-empty">${t("layersEmpty")}</div>`;
      return;
    }

    layersList.innerHTML = "";
    // Show top-most layer first
    const reversed = [...state.layers].reverse();
    const typeSymbols = { text: "T", image: "O", shape: "◇", mindmap: "M", file: "S", drawing: "K", link: "L" };

    for (const layer of reversed) {
      const item = state.items.find((it) => it.layerId === layer.id);
      const isSelected = item && item.id === selectedId;
      const isLocked = Boolean(layer.locked || (item && item.locked));

      const row = document.createElement("div");
      row.className = "layer-row" + (isSelected ? " selected" : "") + (!layer.visible ? " is-hidden" : "");
      row.draggable = true;
      row.dataset.layerId = layer.id;

      row.innerHTML = `
        <div class="layer-type-badge">${item ? typeSymbols[item.type] || "•" : "•"}</div>
        <div class="layer-name" title="${t("dblRenameLayer")}">${escapeHtml(layer.name)}</div>
        <div class="layer-actions">
          <button class="layer-act" data-act="up" title="${t("layerUp")}">↑</button>
          <button class="layer-act" data-act="down" title="${t("layerDown")}">↓</button>
          <button class="layer-act ${!layer.visible ? "active-state" : ""}" data-act="vis" title="${layer.visible ? t("layerHide") : t("layerShow")}">
            ${layer.visible ? "◉" : "◌"}
          </button>
          <button class="layer-act ${isLocked ? "active-state" : ""}" data-act="lock" title="${isLocked ? t("ctxUnlock") : t("ctxLock")}">
            ${isLocked ? "🔒" : "🔓"}
          </button>
          <button class="layer-act danger" data-act="del" title="${t("layerDelete")}">×</button>
        </div>
      `;

      row.addEventListener("click", (e) => {
        if (e.target.closest(".layer-act")) return;
        if (item) {
          selectedId = item.id;
          editingId = null;
          renderAll();
        }
      });

      // Rename on double-click
      const nameEl = row.querySelector(".layer-name");
      nameEl.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        const input = document.createElement("input");
        input.className = "layer-name-input";
        input.value = layer.name;
        nameEl.replaceWith(input);
        input.focus();
        input.select();
        const done = () => {
          layer.name = input.value.trim() || layer.name;
          pushHistory();
          renderLayersPanel();
          scheduleSave();
        };
        input.addEventListener("blur", done, { once: true });
        input.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") input.blur();
        });
      });

      // Action buttons
      row.querySelector('[data-act="up"]').addEventListener("click", (e) => {
        e.stopPropagation();
        moveLayer(layer.id, 1);
      });
      row.querySelector('[data-act="down"]').addEventListener("click", (e) => {
        e.stopPropagation();
        moveLayer(layer.id, -1);
      });
      row.querySelector('[data-act="vis"]').addEventListener("click", (e) => {
        e.stopPropagation();
        layer.visible = !layer.visible;
        pushHistory();
        renderAll();
        scheduleSave();
      });
      row.querySelector('[data-act="lock"]').addEventListener("click", (e) => {
        e.stopPropagation();
        const newState = !isLocked;
        layer.locked = newState;
        if (item) item.locked = newState;
        pushHistory();
        renderAll();
        scheduleSave();
      });
      row.querySelector('[data-act="del"]').addEventListener("click", (e) => {
        e.stopPropagation();
        deleteLayer(layer.id);
      });

      // Drag and drop layer reorder
      row.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/layer-id", layer.id);
      });
      row.addEventListener("dragover", (e) => {
        e.preventDefault();
        row.classList.add("drag-over");
      });
      row.addEventListener("dragleave", () => row.classList.remove("drag-over"));
      row.addEventListener("drop", (e) => {
        e.preventDefault();
        row.classList.remove("drag-over");
        const draggedId = e.dataTransfer.getData("text/layer-id");
        if (!draggedId || draggedId === layer.id) return;
        const fromIdx = state.layers.findIndex((l) => l.id === draggedId);
        const toIdx = state.layers.findIndex((l) => l.id === layer.id);
        if (fromIdx < 0 || toIdx < 0) return;
        const [moved] = state.layers.splice(fromIdx, 1);
        state.layers.splice(toIdx, 0, moved);
        pushHistory();
        renderAll();
        scheduleSave();
      });

      layersList.appendChild(row);
    }
  }

  function moveLayer(layerId, dir) {
    const idx = state.layers.findIndex((l) => l.id === layerId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= state.layers.length) return;
    const [moved] = state.layers.splice(idx, 1);
    state.layers.splice(target, 0, moved);
    pushHistory();
    renderAll();
    scheduleSave();
  }

  function buildPathD(points) {
    if (!points || points.length === 0) return "";
    if (points.length === 1) {
      const p = points[0];
      return `M ${p.x} ${p.y} L ${p.x + 0.1} ${p.y + 0.1}`;
    }
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const cur = points[i];
      const midX = (prev.x + cur.x) / 2;
      const midY = (prev.y + cur.y) / 2;
      d += ` Q ${prev.x} ${prev.y} ${midX} ${midY}`;
    }
    const last = points[points.length - 1];
    d += ` L ${last.x} ${last.y}`;
    return d;
  }

  function formatTrashTime(ts) {
    const d = new Date(ts);
    return d.toLocaleTimeString("sk-SK", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }

  function renderTrash() {
    if (trash.length > 0) {
      trashBadge.textContent = String(trash.length);
      trashBadge.classList.remove("hidden");
    } else {
      trashBadge.classList.add("hidden");
    }

    if (trash.length === 0) {
      trashList.innerHTML = `<div class="trash-empty">${t("trashEmpty")}</div>`;
      return;
    }

    const typeSymbols = { text: "T", image: "O", shape: "◇", mindmap: "M", file: "S", drawing: "K", link: "L" };
    trashList.innerHTML = "";
    for (const entry of trash) {
      const row = document.createElement("div");
      row.className = "trash-row";
      const label = entry.layer?.name || entry.item?.type || "Item";
      const sym = typeSymbols[entry.item?.type] || "•";
      row.innerHTML = `
        <div class="layer-type-badge">${sym}</div>
        <div class="trash-row-info">
          <div class="trash-row-name" title="${escapeHtml(label)}">${escapeHtml(label)}</div>
          <div class="trash-row-meta">${t("trashDeletedAt")} ${formatTrashTime(entry.deletedAt)}</div>
        </div>
        <button class="trash-restore-btn" title="${t("trashRestore")}">${t("trashRestore")}</button>
        <button class="trash-del-perm-btn" title="Remove">×</button>
      `;
      row.querySelector(".trash-restore-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        restoreFromTrash(entry.id);
      });
      row.querySelector(".trash-del-perm-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        trash = trash.filter((t) => t.id !== entry.id);
        renderTrash();
      });
      trashList.appendChild(row);
    }
  }

  function restoreFromTrash(entryId) {
    const idx = trash.findIndex((t) => t.id === entryId);
    if (idx < 0) return;
    const [entry] = trash.splice(idx, 1);
    const layer = deepClone(entry.layer);
    const item = deepClone(entry.item);
    // Avoid id collision if user duplicated/imported
    if (state.layers.some((l) => l.id === layer.id)) {
      layer.id = uid("layer");
      item.layerId = layer.id;
    }
    if (state.items.some((it) => it.id === item.id)) {
      item.id = uid("item");
    }
    state.layers.push(layer);
    state.items.push(item);
    selectedId = item.id;
    pushHistory();
    renderAll();
    renderTrash();
    scheduleSave();
    showToast(t("restoredToast"));
  }

  function deleteLayer(layerId) {
    const layer = getLayer(layerId);
    const item = state.items.find((it) => it.layerId === layerId);
    if (item && layer) {
      trash.unshift({
        id: uid("trash"),
        layer: deepClone(layer),
        item: deepClone(item),
        deletedAt: Date.now(),
      });
    }
    if (item && item.id === selectedId) selectedId = null;
    state.items = state.items.filter((it) => it.layerId !== layerId);
    state.layers = state.layers.filter((l) => l.id !== layerId);
    pushHistory();
    renderAll();
    renderTrash();
    scheduleSave();
  }

  // ===========================
  // ITEM ACTIONS
  // ===========================
  function deleteSelected() {
    if (!selectedId) return;
    const item = getItem(selectedId);
    if (!item) return;
    deleteLayer(item.layerId);
    showToast(t("deletedToast"));
  }

  function toggleLockSelected() {
    if (!selectedId) return;
    const item = getItem(selectedId);
    if (!item) return;
    const next = !isItemLocked(item);
    item.locked = next;
    const layer = getLayer(item.layerId);
    if (layer) layer.locked = next;
    pushHistory();
    renderAll();
    scheduleSave();
    showToast(next ? t("lockedToast") : t("unlockedToast"));
  }

  function duplicateSelected() {
    if (!selectedId) return;
    const item = getItem(selectedId);
    if (!item) return;
    const clone = deepClone(item);
    delete clone.id;
    delete clone.layerId;
    clone.x += 28;
    clone.y += 28;
    clone.locked = false;
    createItemWithLayer(clone, `${getLayer(item.layerId)?.name || t("layerShape")} (copy)`);
    showToast(t("duplicatedToast"));
  }

  // ===========================
  // POINTER: PAN, DRAG, RESIZE, ROTATE
  // ===========================
  viewport.addEventListener("pointerdown", (e) => {
    // Close popovers
    closeAllMobilePopups();

    const isMiddle = e.button === 1;
    const wantPan = isMiddle || activeTool === "hand" || isSpaceDown;

    if (wantPan) {
      e.preventDefault();
      viewport.classList.add("is-panning");
      const startX = e.clientX;
      const startY = e.clientY;
      const origX = state.camera.x;
      const origY = state.camera.y;

      const onMove = (ev) => {
        state.camera.x = clamp(origX + (ev.clientX - startX), -WORLD_LIMIT, WORLD_LIMIT);
        state.camera.y = clamp(origY + (ev.clientY - startY), -WORLD_LIMIT, WORLD_LIMIT);
        updateCameraTransform();
      };
      const onUp = () => {
        viewport.classList.remove("is-panning");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        scheduleSave();
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      return;
    }

    // Freehand Drawing / Eraser / Laser tool
    if (activeTool === "draw" && e.button === 0) {
      e.preventDefault();
      drawPopover.classList.add("hidden");

      // --- ERASER MODE ---
      if (drawMode === "eraser") {
        const eraseAt = (clientX, clientY) => {
          const pt = screenToWorld(clientX, clientY);
          const radius = eraserSize / state.camera.zoom;
          const toDelete = [];
          for (const item of state.items) {
            if (item.type !== "drawing" || !isItemVisible(item) || isItemLocked(item)) continue;
            const sx = item.w / Math.max(1, item.origW || item.w);
            const sy = item.h / Math.max(1, item.origH || item.h);
            const cx = item.x + item.w / 2;
            const cy = item.y + item.h / 2;
            const rad = (-(item.rotation || 0) * Math.PI) / 180;
            const dx = pt.x - cx;
            const dy = pt.y - cy;
            const lx = dx * Math.cos(rad) - dy * Math.sin(rad) + item.w / 2;
            const ly = dx * Math.sin(rad) + dy * Math.cos(rad) + item.h / 2;
            const hitRadius = radius + (item.strokeWidth || 4) / 2;
            const pts = item.points || [];
            for (let i = 0; i < pts.length; i++) {
              const px = pts[i].x * sx;
              const py = pts[i].y * sy;
              if (Math.hypot(lx - px, ly - py) <= hitRadius) {
                toDelete.push(item.layerId);
                break;
              }
            }
          }
          for (const lid of toDelete) {
            deleteLayer(lid);
          }
        };

        eraseAt(e.clientX, e.clientY);
        const onMove = (ev) => eraseAt(ev.clientX, ev.clientY);
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        return;
      }

      // --- LASER POINTER MODE (no layer, auto-fades after laserDuration sec) ---
      if (drawMode === "laser") {
        const startPt = screenToWorld(e.clientX, e.clientY);
        const rawPoints = [startPt];
        const svgNS = "http://www.w3.org/2000/svg";
        const laserSvg = document.createElementNS(svgNS, "svg");
        laserSvg.setAttribute("class", "laser-svg");
        laserSvg.style.filter = `drop-shadow(0 0 6px ${laserColor}) drop-shadow(0 0 12px ${laserColor})`;

        const outerPath = document.createElementNS(svgNS, "path");
        outerPath.setAttribute("fill", "none");
        outerPath.setAttribute("stroke", laserColor);
        outerPath.setAttribute("stroke-width", "6");
        outerPath.setAttribute("stroke-linecap", "round");
        outerPath.setAttribute("stroke-linejoin", "round");
        outerPath.setAttribute("opacity", "0.85");

        const corePath = document.createElementNS(svgNS, "path");
        corePath.setAttribute("fill", "none");
        corePath.setAttribute("stroke", "#ffffff");
        corePath.setAttribute("stroke-width", "2.2");
        corePath.setAttribute("stroke-linecap", "round");
        corePath.setAttribute("stroke-linejoin", "round");

        const d0 = buildPathD(rawPoints);
        outerPath.setAttribute("d", d0);
        corePath.setAttribute("d", d0);
        laserSvg.appendChild(outerPath);
        laserSvg.appendChild(corePath);
        world.appendChild(laserSvg);

        const onMove = (ev) => {
          const pt = screenToWorld(ev.clientX, ev.clientY);
          const last = rawPoints[rawPoints.length - 1];
          if (Math.hypot(pt.x - last.x, pt.y - last.y) >= 1.5) {
            rawPoints.push(pt);
            const d = buildPathD(rawPoints);
            outerPath.setAttribute("d", d);
            corePath.setAttribute("d", d);
          }
        };

        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          const fadeMs = 450;
          const waitMs = Math.max(200, laserDuration * 1000 - fadeMs);
          setTimeout(() => {
            laserSvg.classList.add("fading");
            setTimeout(() => laserSvg.remove(), fadeMs + 40);
          }, waitMs);
        };

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        return;
      }

      // --- PEN 1 / PEN 2 MODE ---
      const activePen = penConfigs[drawMode] || penConfigs.pen1;
      const strokeColor = activePen.color;
      const strokeWidth = activePen.size;
      const startPt = screenToWorld(e.clientX, e.clientY);
      const rawPoints = [startPt];

      const svgNS = "http://www.w3.org/2000/svg";
      const liveSvg = document.createElementNS(svgNS, "svg");
      liveSvg.setAttribute("class", "live-draw-svg");
      const livePath = document.createElementNS(svgNS, "path");
      livePath.setAttribute("fill", "none");
      livePath.setAttribute("stroke", strokeColor);
      livePath.setAttribute("stroke-width", String(strokeWidth));
      livePath.setAttribute("stroke-linecap", "round");
      livePath.setAttribute("stroke-linejoin", "round");
      livePath.setAttribute("d", buildPathD(rawPoints));
      liveSvg.appendChild(livePath);
      world.appendChild(liveSvg);

      const onMove = (ev) => {
        const pt = screenToWorld(ev.clientX, ev.clientY);
        const last = rawPoints[rawPoints.length - 1];
        if (Math.hypot(pt.x - last.x, pt.y - last.y) >= 1.5) {
          rawPoints.push(pt);
          livePath.setAttribute("d", buildPathD(rawPoints));
        }
      };

      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        liveSvg.remove();

        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        for (const p of rawPoints) {
          minX = Math.min(minX, p.x);
          minY = Math.min(minY, p.y);
          maxX = Math.max(maxX, p.x);
          maxY = Math.max(maxY, p.y);
        }
        const pad = Math.max(8, strokeWidth);
        minX -= pad;
        minY -= pad;
        maxX += pad;
        maxY += pad;
        const w = Math.max(24, Math.round(maxX - minX));
        const h = Math.max(24, Math.round(maxY - minY));
        const normPoints = rawPoints.map((p) => ({
          x: Math.round((p.x - minX) * 10) / 10,
          y: Math.round((p.y - minY) * 10) / 10,
        }));

        createItemWithLayer({
          type: "drawing",
          x: Math.round(minX),
          y: Math.round(minY),
          w,
          h,
          origW: w,
          origH: h,
          stroke: strokeColor,
          strokeWidth,
          points: normPoints,
        });
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      return;
    }

    // Clicked empty canvas -> deselect
    if (e.target === viewport || e.target === gridBg || e.target === world) {
      if (selectedId || editingId) {
        selectedId = null;
        editingId = null;
        renderAll();
      }
    }
  });

  function onItemPointerDown(e, item) {
    if (e.button !== 0 || activeTool === "hand" || isSpaceDown) return;
    if (editingId === item.id) {
      e.stopPropagation();
      return;
    }
    e.stopPropagation();
    shapePicker.classList.add("hidden");
    exportMenu.classList.add("hidden");

    if (selectedId !== item.id) {
      selectedId = item.id;
      editingId = null;
      renderAll();
    }

    if (isItemLocked(item)) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = item.x;
    const origY = item.y;
    let moved = false;

    const onMove = (ev) => {
      const dx = (ev.clientX - startX) / state.camera.zoom;
      const dy = (ev.clientY - startY) / state.camera.zoom;
      if (Math.hypot(dx, dy) > 2) moved = true;
      item.x = Math.round(origX + dx);
      item.y = Math.round(origY + dy);
      const el = world.querySelector(`.canvas-item[data-id="${item.id}"]`);
      if (el) {
        el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rotation || 0}deg)`;
      }
      renderSelectionOverlay();
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      if (moved) {
        pushHistory();
        scheduleSave();
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  function onItemDoubleClick(e, item) {
    e.stopPropagation();
    if (isItemLocked(item)) return;
    if (item.type === "text" || item.type === "shape") {
      focusEditItem(item.id);
    }
  }

  // Resize & Rotate handles
  selBox.addEventListener("pointerdown", (e) => {
    const handle = e.target.closest(".handle");
    if (!handle) return;
    const item = selectedId ? getItem(selectedId) : null;
    if (!item || isItemLocked(item)) return;
    e.stopPropagation();
    e.preventDefault();

    const kind = handle.dataset.handle;
    const cx = item.x + item.w / 2;
    const cy = item.y + item.h / 2;

    if (kind === "rotate") {
      selBox.classList.add("show-badge");
      const startPointer = screenToWorld(e.clientX, e.clientY);
      const startAngle = Math.atan2(startPointer.y - cy, startPointer.x - cx);
      const origRot = item.rotation || 0;

      const onMove = (ev) => {
        const pt = screenToWorld(ev.clientX, ev.clientY);
        const curAngle = Math.atan2(pt.y - cy, pt.x - cx);
        let deg = origRot + ((curAngle - startAngle) * 180) / Math.PI;
        if (ev.shiftKey) deg = Math.round(deg / 15) * 15;
        deg = ((deg % 360) + 360) % 360;
        item.rotation = Math.round(deg);
        const el = world.querySelector(`.canvas-item[data-id="${item.id}"]`);
        if (el) el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rotation}deg)`;
        renderSelectionOverlay();
        const rotInput = document.getElementById("ctx-rot");
        if (rotInput) rotInput.value = String(item.rotation);
      };
      const onUp = () => {
        selBox.classList.remove("show-badge");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        pushHistory();
        scheduleSave();
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      return;
    }

    // Resizing in local rotated coordinate space
    const startX = e.clientX;
    const startY = e.clientY;
    const orig = { x: item.x, y: item.y, w: item.w, h: item.h };
    const rad = ((item.rotation || 0) * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const minW = item.type === "mindmap" ? 300 : 48;
    const minH = item.type === "mindmap" ? 180 : 36;

    const onMove = (ev) => {
      const wdx = (ev.clientX - startX) / state.camera.zoom;
      const wdy = (ev.clientY - startY) / state.camera.zoom;
      // Local delta
      const ldx = wdx * cos + wdy * sin;
      const ldy = -wdx * sin + wdy * cos;

      let dw = 0, dh = 0, shiftX = 0, shiftY = 0;

      if (kind.includes("e")) { dw = ldx; shiftX = ldx / 2; }
      if (kind.includes("w")) { dw = -ldx; shiftX = ldx / 2; }
      if (kind.includes("s")) { dh = ldy; shiftY = ldy / 2; }
      if (kind.includes("n")) { dh = -ldy; shiftY = ldy / 2; }

      let newW = orig.w + dw;
      let newH = orig.h + dh;

      if (newW < minW) {
        const diff = minW - newW;
        newW = minW;
        if (kind.includes("w")) shiftX -= diff / 2;
        if (kind.includes("e")) shiftX += diff / 2;
      }
      if (newH < minH) {
        const diff = minH - newH;
        newH = minH;
        if (kind.includes("n")) shiftY -= diff / 2;
        if (kind.includes("s")) shiftY += diff / 2;
      }

      const newCx = (orig.x + orig.w / 2) + (shiftX * cos - shiftY * sin);
      const newCy = (orig.y + orig.h / 2) + (shiftX * sin + shiftY * cos);

      item.w = Math.round(newW);
      item.h = Math.round(newH);
      item.x = Math.round(newCx - item.w / 2);
      item.y = Math.round(newCy - item.h / 2);

      const el = world.querySelector(`.canvas-item[data-id="${item.id}"]`);
      if (el) {
        el.style.width = `${item.w}px`;
        el.style.height = `${item.h}px`;
        el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rotation || 0}deg)`;
      }
      renderSelectionOverlay();
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      pushHistory();
      scheduleSave();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  });

  // Wheel Zoom & Trackpad Pan
  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) >= 4) {
        const zoomFactor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
        setZoom(state.camera.zoom * zoomFactor, e.clientX, e.clientY);
      } else {
        state.camera.x = clamp(state.camera.x - e.deltaX, -WORLD_LIMIT, WORLD_LIMIT);
        state.camera.y = clamp(state.camera.y - e.deltaY, -WORLD_LIMIT, WORLD_LIMIT);
        updateCameraTransform();
        scheduleSave();
      }
    },
    { passive: false }
  );

  // ===========================
  // KEYBOARD SHORTCUTS
  // ===========================
  window.addEventListener("keydown", (e) => {
    const targetTag = e.target.tagName;
    const isTyping = targetTag === "INPUT" || targetTag === "TEXTAREA" || e.target.isContentEditable;

    if (e.code === "Space" && !isTyping) {
      isSpaceDown = true;
      viewport.classList.add("tool-hand");
      toolCursor.classList.add("hidden");
      return;
    }

    if (isTyping) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) redo();
      else undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
      e.preventDefault();
      redo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
      e.preventDefault();
      duplicateSelected();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "0") {
      e.preventDefault();
      setZoom(1);
      return;
    }

    if (e.key === "Delete" || e.key === "Backspace") {
      if (selectedId) {
        e.preventDefault();
        deleteSelected();
      }
    } else if (e.key.toLowerCase() === "v") {
      setTool("select");
    } else if (e.key.toLowerCase() === "h") {
      setTool("hand");
    } else if (e.key.toLowerCase() === "d") {
      setTool("draw");
    } else if (e.key.toLowerCase() === "t") {
      addTextItem();
    } else if (e.key === "+" || e.key === "=") {
      setZoom(state.camera.zoom * 1.15);
    } else if (e.key === "-") {
      setZoom(state.camera.zoom / 1.15);
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") {
      isSpaceDown = false;
      if (activeTool !== "hand") viewport.classList.remove("tool-hand");
      updateToolCursorStyle();
    }
  });

  // Paste image from clipboard
  window.addEventListener("paste", (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const ci of items) {
      if (ci.type.startsWith("image/")) {
        const file = ci.getAsFile();
        if (file) {
          addImageFromFile(file);
          showToast(t("pastedImageToast"));
        }
        break;
      }
    }
  });

  // Drag & Drop files onto canvas
  let dragCounter = 0;
  window.addEventListener("dragenter", (e) => {
    if (e.dataTransfer?.types?.includes("Files")) {
      dragCounter++;
      dropOverlay.classList.remove("hidden");
    }
  });
  window.addEventListener("dragleave", () => {
    dragCounter = Math.max(0, dragCounter - 1);
    if (dragCounter === 0) dropOverlay.classList.add("hidden");
  });
  window.addEventListener("dragover", (e) => e.preventDefault());
  window.addEventListener("drop", (e) => {
    e.preventDefault();
    dragCounter = 0;
    dropOverlay.classList.add("hidden");
    const files = e.dataTransfer?.files;
    if (!files || !files.length) return;
    const pos = screenToWorld(e.clientX, e.clientY);
    [...files].forEach((file, idx) => {
      const offsetPos = { x: pos.x + idx * 30, y: pos.y + idx * 30 };
      if (file.type.startsWith("image/")) addImageFromFile(file, offsetPos);
      else addFileAttachment(file, offsetPos);
    });
  });

  // ===========================
  // EXPORT PNG & JSON / IMPORT JSON
  // ===========================
  function exportJSON() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      camera: state.camera,
      layers: state.layers,
      items: state.items,
      layerCounters,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = getExportFilename("json");
    a.click();
    URL.revokeObjectURL(url);
    showToast(t("exportedJsonToast"));
  }

  function importJSONFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed.items) || !Array.isArray(parsed.layers)) {
          throw new Error("Invalid format");
        }
        state.layers = parsed.layers;
        state.items = parsed.items;
        if (parsed.camera) state.camera = parsed.camera;
        if (parsed.layerCounters) layerCounters = parsed.layerCounters;
        selectedId = null;
        editingId = null;
        pushHistory();
        renderAll();
        scheduleSave();
        showToast(t("importedJsonToast"));
      } catch {
        showToast(t("invalidJsonToast"));
      }
    };
    reader.readAsText(file);
  }

  function loadImageEl(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, align = "left") {
    const paragraphs = String(text || "").split("\n");
    ctx.textAlign = align;
    let curY = y;
    for (const p of paragraphs) {
      const words = p.split(" ");
      let line = "";
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          ctx.fillText(line, x, curY);
          line = word;
          curY += lineHeight;
        } else {
          line = test;
        }
      }
      ctx.fillText(line, x, curY);
      curY += lineHeight;
    }
  }

  async function exportPNG() {
    const layerOrder = new Map(state.layers.map((l, idx) => [l.id, idx]));
    const visibleItems = [...state.items]
      .filter(isItemVisible)
      .sort((a, b) => (layerOrder.get(a.layerId) ?? 0) - (layerOrder.get(b.layerId) ?? 0));

    if (visibleItems.length === 0) {
      showToast(t("canvasEmptyToast"));
      return;
    }

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const it of visibleItems) {
      minX = Math.min(minX, it.x);
      minY = Math.min(minY, it.y);
      maxX = Math.max(maxX, it.x + it.w);
      maxY = Math.max(maxY, it.y + it.h);
    }
    const pad = 64;
    const width = Math.min(4096, Math.max(400, Math.ceil(maxX - minX + pad * 2)));
    const height = Math.min(4096, Math.max(300, Math.ceil(maxY - minY + pad * 2)));
    const scale = 2;

    const canvas = document.createElement("canvas");
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);

    // Background + dot grid (respects Light / Dark mode)
    const isDark = document.body.classList.contains("dark-mode");
    ctx.fillStyle = isDark ? "#0f1115" : "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = isDark ? "rgba(226,232,240,0.35)" : "rgba(24,24,27,0.45)";
    for (let gx = (GRID_STEP - ((minX - pad) % GRID_STEP)) % GRID_STEP; gx < width; gx += GRID_STEP) {
      for (let gy = (GRID_STEP - ((minY - pad) % GRID_STEP)) % GRID_STEP; gy < height; gy += GRID_STEP) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.save();
    ctx.translate(-minX + pad, -minY + pad);

    for (const item of visibleItems) {
      ctx.save();
      const cx = item.x + item.w / 2;
      const cy = item.y + item.h / 2;
      ctx.translate(cx, cy);
      ctx.rotate(((item.rotation || 0) * Math.PI) / 180);
      ctx.translate(-item.w / 2, -item.h / 2);

      if (item.type === "text") {
        if (item.bgColor && item.bgColor !== "transparent") {
          ctx.fillStyle = item.bgColor;
          roundRect(ctx, 0, 0, item.w, item.h, 8);
          ctx.fill();
        }
        const fSize = item.fontSize || 20;
        ctx.font = `${item.fontStyle || "normal"} ${item.fontWeight || "500"} ${fSize}px ${item.fontFamily || "Inter, sans-serif"}`;
        const usesAuto = item.autoColor === true || (!item.bgColor || item.bgColor === "transparent") && (!item.color || item.color.toLowerCase() === "#0f172a");
        ctx.fillStyle = usesAuto ? (isDark ? "#f8fafc" : "#0f172a") : (item.color || "#0f172a");
        ctx.textBaseline = "top";
        const ax = item.textAlign === "center" ? item.w / 2 : item.textAlign === "right" ? item.w - 14 : 14;
        drawWrappedText(ctx, item.text, ax, 10, item.w - 28, fSize * 1.4, item.textAlign || "left");
      } else if (item.type === "image") {
        const img = await loadImageEl(item.src);
        if (img) {
          ctx.globalAlpha = item.opacity ?? 1;
          ctx.beginPath();
          roundRect(ctx, 0, 0, item.w, item.h, item.borderRadius ?? 10);
          ctx.clip();
          ctx.drawImage(img, 0, 0, item.w, item.h);
        }
      } else if (item.type === "shape") {
        ctx.fillStyle = item.fill || "#dbeafe";
        ctx.strokeStyle = item.stroke || "#2563eb";
        ctx.lineWidth = item.strokeWidth || 2.5;
        if (item.shapeType === "circle") {
          ctx.beginPath();
          ctx.ellipse(item.w / 2, item.h / 2, item.w / 2 - 2, item.h / 2 - 2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (item.shapeType === "roundRect") {
          roundRect(ctx, 2, 2, item.w - 4, item.h - 4, 18);
          ctx.fill();
          ctx.stroke();
        } else if (item.shapeType === "triangle") {
          ctx.beginPath();
          ctx.moveTo(item.w / 2, 3);
          ctx.lineTo(item.w - 3, item.h - 3);
          ctx.lineTo(3, item.h - 3);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (item.shapeType === "diamond") {
          ctx.beginPath();
          ctx.moveTo(item.w / 2, 3);
          ctx.lineTo(item.w - 3, item.h / 2);
          ctx.lineTo(item.w / 2, item.h - 3);
          ctx.lineTo(3, item.h / 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (item.shapeType === "star") {
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const ang = (Math.PI / 5) * i - Math.PI / 2;
            const r = i % 2 === 0 ? 0.48 : 0.22;
            const px = item.w / 2 + Math.cos(ang) * item.w * r;
            const py = item.h / 2 + Math.sin(ang) * item.h * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (item.shapeType === "arrow") {
          ctx.beginPath();
          ctx.moveTo(6, item.h / 2);
          ctx.lineTo(item.w - 14, item.h / 2);
          ctx.moveTo(item.w - 28, item.h / 2 - 14);
          ctx.lineTo(item.w - 10, item.h / 2);
          ctx.lineTo(item.w - 28, item.h / 2 + 14);
          ctx.stroke();
        } else {
          const r = Math.max(0, Math.min(item.borderRadius ?? 0, Math.min(item.w, item.h) / 2));
          if (r > 0) {
            roundRect(ctx, 2, 2, item.w - 4, item.h - 4, r);
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.fillRect(2, 2, item.w - 4, item.h - 4);
            ctx.strokeRect(2, 2, item.w - 4, item.h - 4);
          }
        }
        if (item.text) {
          ctx.fillStyle = item.color || "#0f172a";
          ctx.font = `500 ${item.fontSize || 16}px Inter, sans-serif`;
          ctx.textBaseline = "middle";
          drawWrappedText(ctx, item.text, item.w / 2, item.h / 2, item.w * 0.78, (item.fontSize || 16) * 1.25, "center");
        }
      } else if (item.type === "file") {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "rgba(15,23,42,0.18)";
        ctx.lineWidth = 1.5;
        roundRect(ctx, 0, 0, item.w, item.h, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#eff6ff";
        roundRect(ctx, 14, item.h / 2 - 22, 44, 44, 10);
        ctx.fill();
        ctx.fillStyle = "#2563eb";
        ctx.font = "700 11px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(fileBadgeInfo(item.fileName, item.fileType).label, 36, item.h / 2);
        ctx.fillStyle = "#0f172a";
        ctx.font = "600 13px Inter, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText((item.fileName || "Súbor").slice(0, 24), 70, item.h / 2 - 7);
        ctx.fillStyle = "#64748b";
        ctx.font = "11px monospace";
        ctx.fillText(formatBytes(item.fileSize), 70, item.h / 2 + 12);
      } else if (item.type === "mindmap") {
        ctx.fillStyle = "rgba(255,255,255,0.75)";
        ctx.strokeStyle = "rgba(15,23,42,0.15)";
        ctx.setLineDash([6, 6]);
        roundRect(ctx, 0, 0, item.w, item.h, 18);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        const accent = item.accent || "#2563eb";
        const map = new Map(item.nodes.map((n) => [n.id, n]));
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.5;
        for (const n of item.nodes) {
          if (!n.parentId) continue;
          const p = map.get(n.parentId);
          if (!p) continue;
          const dx = (n.x - p.x) * 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.bezierCurveTo(p.x + dx, p.y, n.x - dx, n.y, n.x, n.y);
          ctx.stroke();
        }
        for (const n of item.nodes) {
          const isRoot = n.parentId === null;
          ctx.font = `${isRoot ? "700 14px" : "500 13px"} Inter, sans-serif`;
          const tw = Math.max(96, Math.min(180, ctx.measureText(n.text).width + 28));
          const th = isRoot ? 42 : 34;
          ctx.fillStyle = isRoot ? accent : "#ffffff";
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          roundRect(ctx, n.x - tw / 2, n.y - th / 2, tw, th, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = isRoot ? "#ffffff" : "#0f172a";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(n.text, n.x, n.y);
        }
      } else if (item.type === "drawing") {
        const pts = item.points || [];
        if (pts.length > 0) {
          const sx = item.w / Math.max(1, item.origW || item.w);
          const sy = item.h / Math.max(1, item.origH || item.h);
          ctx.strokeStyle = item.stroke || "#0f172a";
          ctx.lineWidth = item.strokeWidth || 4;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(pts[0].x * sx, pts[0].y * sy);
          for (let i = 1; i < pts.length; i++) {
            const p = pts[i - 1];
            const c = pts[i];
            ctx.quadraticCurveTo(p.x * sx, p.y * sy, ((p.x + c.x) / 2) * sx, ((p.y + c.y) / 2) * sy);
          }
          const last = pts[pts.length - 1];
          ctx.lineTo(last.x * sx, last.y * sy);
          ctx.stroke();
        }
      } else if (item.type === "link") {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "rgba(15,23,42,0.16)";
        ctx.lineWidth = 1.2;
        roundRect(ctx, 0, 0, item.w, item.h, 6);
        ctx.fill();
        ctx.stroke();

        const imgH = Math.max(80, item.h - 92);
        if (item.image) {
          const img = await loadImageEl(item.image);
          if (img) {
            ctx.save();
            ctx.beginPath();
            roundRect(ctx, 10, 10, item.w - 20, imgH, 3);
            ctx.clip();
            ctx.drawImage(img, 10, 10, item.w - 20, imgH);
            ctx.restore();
          } else {
            ctx.fillStyle = "#f1f5f9";
            ctx.fillRect(10, 10, item.w - 20, imgH);
          }
        } else {
          ctx.fillStyle = "#f1f5f9";
          ctx.fillRect(10, 10, item.w - 20, imgH);
        }

        const ty = imgH + 20;
        ctx.fillStyle = "#2563eb";
        ctx.font = "500 14px Inter, sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillText((item.title || item.domain || item.url).slice(0, 38), 10, ty);
        if (item.description) {
          ctx.fillStyle = "#1e293b";
          ctx.font = "400 12px Inter, sans-serif";
          drawWrappedText(ctx, item.description.slice(0, 95), 10, ty + 20, item.w - 20, 16, "left");
        }
        ctx.fillStyle = "#64748b";
        ctx.font = "400 11.5px Inter, sans-serif";
        ctx.fillText(item.domain || getDomainFromUrl(item.url), 10, item.h - 22);
      }

      ctx.restore();
    }
    ctx.restore();

    const dataUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = getExportFilename("png");
    a.click();
    showToast(t("exportedPngToast"));
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function closeAllMobilePopups(exceptEl = null) {
    [zoomPopover, toolsPopover, shapePicker, drawPopover, linkPopover, trashPopover, canvasesPopover, exportMenu].forEach(
      (el) => {
        if (el && el !== exceptEl) el.classList.add("hidden");
      }
    );
  }
  function updatePanSelectButton() {
    if (!btnPanSelectToggle) return;
    const isPan = activeTool === "hand";
    btnPanSelectToggle.classList.toggle("active", isPan);
    if (iconModeSelect) iconModeSelect.classList.toggle("hidden", isPan);
    if (iconModeHand) iconModeHand.classList.toggle("hidden", !isPan);
    if (lblPanSelect) lblPanSelect.textContent = isPan ? t("toolPan") : t("toolSelect");
  }

  function setTool(tool) {
    activeTool = tool;
    document.querySelectorAll(".dock-btn[data-tool]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tool === tool);
    });
    updatePanSelectButton();
    viewport.classList.toggle("tool-hand", tool === "hand" || isSpaceDown);
    viewport.classList.toggle("tool-draw", tool === "draw" && !isSpaceDown);
    viewport.classList.toggle("mode-eraser", tool === "draw" && drawMode === "eraser" && !isSpaceDown);
    if (tool !== "draw") {
      drawPopover.classList.add("hidden");
      toolCursor.classList.add("hidden");
    } else {
      updateToolCursorStyle();
    }
  }

  if (btnPanSelectToggle) {
    btnPanSelectToggle.addEventListener("click", () => {
      closeAllMobilePopups();
      setTool(activeTool === "hand" ? "select" : "hand");
    });
  }

  if (btnMobileZoom) {
    btnMobileZoom.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = zoomPopover.classList.contains("hidden");
      closeAllMobilePopups();
      if (willOpen) zoomPopover.classList.remove("hidden");
    });
  }

  if (btnMobileTools) {
    btnMobileTools.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = toolsPopover.classList.contains("hidden");
      closeAllMobilePopups();
      if (willOpen) toolsPopover.classList.remove("hidden");
    });
  }

  document.querySelectorAll(".dock-btn[data-tool]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const tool = btn.dataset.tool;
      if (tool === "draw") {
        e.stopPropagation();
        setTool("draw");
        closeAllMobilePopups(drawPopover);
        drawPopover.classList.remove("hidden");
      } else {
        setTool(tool);
        closeAllMobilePopups();
      }
    });
  });

  // Draw popover controls (Ceruzka 1, Ceruzka 2, Guma, Laser)
  const drawPenControls = document.getElementById("draw-pen-controls");
  const drawEraserControls = document.getElementById("draw-eraser-controls");
  const drawLaserControls = document.getElementById("draw-laser-controls");
  const drawColorInput = document.getElementById("draw-color-input");
  const drawSizeInput = document.getElementById("draw-size-input");
  const drawSizeVal = document.getElementById("draw-size-val");
  const dotPen1 = document.getElementById("dot-pen1");
  const dotPen2 = document.getElementById("dot-pen2");
  const dotLaser = document.getElementById("dot-laser");
  const eraserSizeInput = document.getElementById("eraser-size-input");
  const eraserSizeVal = document.getElementById("eraser-size-val");

  // Custom cursor dot + Laser hover trail (max 30px, fades over 1s)
  let laserTrailPoints = []; // { x, y, t }
  let laserTrailRaf = null;
  let lastPointerOverCanvas = false;

  function updateToolCursorStyle() {
    if (activeTool !== "draw" || isSpaceDown || !lastPointerOverCanvas) {
      toolCursor.classList.add("hidden");
      return;
    }
    toolCursor.classList.remove("hidden", "mode-pen", "mode-laser", "mode-eraser");
    if (drawMode === "laser") {
      toolCursor.classList.add("mode-laser");
      toolCursor.style.width = "10px";
      toolCursor.style.height = "10px";
      toolCursor.style.background = laserColor;
      toolCursor.style.boxShadow = `0 0 8px ${laserColor}, 0 0 14px ${laserColor}`;
    } else if (drawMode === "eraser") {
      toolCursor.classList.add("mode-eraser");
      const sz = Math.max(12, eraserSize);
      toolCursor.style.width = `${sz}px`;
      toolCursor.style.height = `${sz}px`;
      toolCursor.style.background = "rgba(255, 255, 255, 0.4)";
      toolCursor.style.boxShadow = "0 0 0 1px rgba(255, 255, 255, 0.85)";
    } else {
      const cfg = penConfigs[drawMode] || penConfigs.pen1;
      toolCursor.classList.add("mode-pen");
      const sz = clamp(cfg.size * state.camera.zoom, 6, 36);
      toolCursor.style.width = `${sz}px`;
      toolCursor.style.height = `${sz}px`;
      toolCursor.style.background = cfg.color;
      toolCursor.style.boxShadow = "0 0 0 1px rgba(15, 23, 42, 0.35)";
    }
  }

  function renderLaserTrailFrame() {
    const now = performance.now();
    const maxAge = 1000; // fades out after 1 second
    laserTrailPoints = laserTrailPoints.filter((p) => now - p.t < maxAge);

    // Trim trail to approx. 2.5 cm (~95px at 100% zoom), scaled with current zoom
    const maxTrailLen = clamp(95 * state.camera.zoom, 28, 320);
    let totalLen = 0;
    const trimmed = [];
    for (let i = laserTrailPoints.length - 1; i >= 0; i--) {
      const pt = laserTrailPoints[i];
      if (trimmed.length > 0) {
        const prev = trimmed[0];
        const seg = Math.hypot(prev.x - pt.x, prev.y - pt.y);
        if (totalLen + seg > maxTrailLen) {
          const remain = maxTrailLen - totalLen;
          if (remain > 0.5 && seg > 0) {
            const ratio = remain / seg;
            trimmed.unshift({
              x: prev.x - (prev.x - pt.x) * ratio,
              y: prev.y - (prev.y - pt.y) * ratio,
              t: pt.t,
            });
          }
          break;
        }
        totalLen += seg;
      }
      trimmed.unshift(pt);
    }
    laserTrailPoints = trimmed;

    laserTrailSvg.innerHTML = "";
    if (laserTrailPoints.length >= 2) {
      const svgNS = "http://www.w3.org/2000/svg";
      for (let i = 1; i < laserTrailPoints.length; i++) {
        const p0 = laserTrailPoints[i - 1];
        const p1 = laserTrailPoints[i];
        const ageFactor = clamp(1 - (now - p1.t) / maxAge, 0, 1);
        const posFactor = i / (laserTrailPoints.length - 1);
        const alpha = ageFactor * posFactor * 0.85;
        if (alpha <= 0.02) continue;

        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", String(p0.x));
        line.setAttribute("y1", String(p0.y));
        line.setAttribute("x2", String(p1.x));
        line.setAttribute("y2", String(p1.y));
        line.setAttribute("stroke", laserColor);
        line.setAttribute("stroke-width", String(Math.max(1.2, 4.5 * posFactor)));
        line.setAttribute("stroke-linecap", "round");
        line.setAttribute("opacity", String(alpha));
        line.style.filter = `drop-shadow(0 0 4px ${laserColor})`;
        laserTrailSvg.appendChild(line);
      }
    }

    if (laserTrailPoints.length > 0) {
      laserTrailRaf = requestAnimationFrame(renderLaserTrailFrame);
    } else {
      laserTrailRaf = null;
    }
  }

  function pushLaserTrailPoint(x, y) {
    const now = performance.now();
    const last = laserTrailPoints[laserTrailPoints.length - 1];
    if (!last || Math.hypot(x - last.x, y - last.y) >= 1) {
      laserTrailPoints.push({ x, y, t: now });
      if (!laserTrailRaf) {
        laserTrailRaf = requestAnimationFrame(renderLaserTrailFrame);
      }
    }
  }

  window.addEventListener("pointermove", (e) => {
    const overUI = Boolean(
      e.target.closest?.(".floating-bar, .pill-dock, .layers-panel, .draw-popover, .shape-picker, .trash-popover, .popover-menu")
    );
    lastPointerOverCanvas = !overUI && activeTool === "draw" && !isSpaceDown;

    if (lastPointerOverCanvas) {
      toolCursor.style.left = `${e.clientX}px`;
      toolCursor.style.top = `${e.clientY}px`;
      updateToolCursorStyle();
      if (drawMode === "laser") {
        pushLaserTrailPoint(e.clientX, e.clientY);
      }
    } else {
      toolCursor.classList.add("hidden");
    }
  });

  document.addEventListener("pointerleave", () => {
    lastPointerOverCanvas = false;
    toolCursor.classList.add("hidden");
  });

  function syncDrawModeUI() {
    drawPopover.querySelectorAll(".draw-tool-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.drawMode === drawMode);
    });
    const isPen = drawMode === "pen1" || drawMode === "pen2";
    drawPenControls.classList.toggle("hidden", !isPen);
    drawEraserControls.classList.toggle("hidden", drawMode !== "eraser");
    drawLaserControls.classList.toggle("hidden", drawMode !== "laser");
    viewport.classList.toggle("mode-eraser", activeTool === "draw" && drawMode === "eraser");

    dotPen1.style.background = penConfigs.pen1.color;
    dotPen2.style.background = penConfigs.pen2.color;
    dotLaser.style.background = laserColor;

    if (isPen) {
      const cfg = penConfigs[drawMode];
      drawColorInput.value = cfg.color;
      drawSizeInput.value = String(cfg.size);
      drawSizeVal.textContent = `${cfg.size}px`;
      drawPopover.querySelectorAll(".draw-swatch").forEach((s) => {
        s.classList.toggle("active", s.dataset.color.toLowerCase() === cfg.color.toLowerCase());
      });
    }
    updateToolCursorStyle();
  }

  drawPopover.querySelectorAll(".draw-tool-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      drawMode = btn.dataset.drawMode;
      setTool("draw");
      syncDrawModeUI();
    });
  });

  drawPopover.querySelectorAll(".draw-swatch").forEach((sw) => {
    sw.addEventListener("click", (e) => {
      e.stopPropagation();
      if (drawMode !== "pen1" && drawMode !== "pen2") return;
      penConfigs[drawMode].color = sw.dataset.color;
      syncDrawModeUI();
    });
  });
  drawColorInput.addEventListener("input", (e) => {
    if (drawMode !== "pen1" && drawMode !== "pen2") return;
    penConfigs[drawMode].color = e.target.value;
    syncDrawModeUI();
  });
  drawSizeInput.addEventListener("input", (e) => {
    if (drawMode !== "pen1" && drawMode !== "pen2") return;
    const sz = Number(e.target.value) || 4;
    penConfigs[drawMode].size = sz;
    drawSizeVal.textContent = `${sz}px`;
  });

  eraserSizeInput.addEventListener("input", (e) => {
    eraserSize = Number(e.target.value) || 24;
    eraserSizeVal.textContent = `${eraserSize}px`;
  });

  drawPopover.querySelectorAll(".dur-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      laserDuration = Number(btn.dataset.dur) || 3;
      drawPopover.querySelectorAll(".dur-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  drawPopover.querySelectorAll(".laser-swatch").forEach((sw) => {
    sw.addEventListener("click", (e) => {
      e.stopPropagation();
      laserColor = sw.dataset.color;
      dotLaser.style.background = laserColor;
      drawPopover.querySelectorAll(".laser-swatch").forEach((s) => s.classList.toggle("active", s === sw));
    });
  });

  syncDrawModeUI();

  function getDomainFromUrl(rawUrl) {
    try {
      return new URL(rawUrl).hostname.replace(/^www\./i, "");
    } catch {
      return rawUrl.replace(/^https?:\/\//i, "").split("/")[0] || "web";
    }
  }

  function normalizeUrl(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  async function addLinkItem(rawUrl, pos) {
    const url = normalizeUrl(rawUrl);
    if (!url) return;
    const domain = getDomainFromUrl(url);
    const fallbackFavicon = `https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(domain)}`;
    let title = domain;
    let description = url;
    let image = "";
    let favicon = fallbackFavicon;

    linkSubmitBtn.disabled = true;
    linkSubmitBtn.textContent = "Načítam...";

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(url)}`, {
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const json = await res.json();
        const data = json && json.data ? json.data : {};
        if (data.title) title = data.title;
        if (data.description) description = data.description;
        if (data.image && data.image.url) image = data.image.url;
        if (data.logo && data.logo.url) favicon = data.logo.url;
      }
    } catch {
      // Fallback cleanly to domain + favicon if offline or blocked
    } finally {
      linkSubmitBtn.disabled = false;
      linkSubmitBtn.textContent = "Pridať";
    }

    const c = pos || getViewportCenterWorld();
    createItemWithLayer(
      {
        type: "link",
        x: Math.round(c.x - 165),
        y: Math.round(c.y - 135),
        w: 330,
        h: 270,
        url,
        domain,
        title,
        description,
        image,
        favicon,
      },
      nextLayerName("link", domain.slice(0, 18))
    );
    showToast(t("linkAddedToast"));
  }

  document.getElementById("btn-add-link").addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = linkPopover.classList.contains("hidden");
    closeAllMobilePopups();
    if (willOpen) {
      linkPopover.classList.remove("hidden");
      setTool("select");
      linkUrlInput.value = "";
      setTimeout(() => linkUrlInput.focus(), 30);
    }
  });

  linkForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const raw = linkUrlInput.value.trim();
    if (!raw) return;
    await addLinkItem(raw);
    linkPopover.classList.add("hidden");
    linkUrlInput.value = "";
  });

  // Trash popover controls
  document.getElementById("btn-trash").addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = trashPopover.classList.contains("hidden");
    closeAllMobilePopups();
    if (willOpen) {
      trashPopover.classList.remove("hidden");
      renderTrash();
    }
  });
  document.getElementById("btn-empty-trash").addEventListener("click", (e) => {
    e.stopPropagation();
    if (trash.length === 0) return;
    trash = [];
    renderTrash();
    showToast(t("trashEmptiedToast"));
  });

  document.getElementById("btn-add-text").addEventListener("click", () => {
    setTool("select");
    closeAllMobilePopups();
    addTextItem();
  });

  document.getElementById("btn-add-image").addEventListener("click", () => {
    closeAllMobilePopups();
    inputImage.value = "";
    inputImage.click();
  });
  inputImage.addEventListener("change", () => {
    [...inputImage.files].forEach((f, idx) => {
      const c = getViewportCenterWorld();
      addImageFromFile(f, { x: c.x + idx * 30, y: c.y + idx * 30 });
    });
  });

  document.getElementById("btn-add-file").addEventListener("click", () => {
    closeAllMobilePopups();
    inputFile.value = "";
    inputFile.click();
  });
  inputFile.addEventListener("change", () => {
    [...inputFile.files].forEach((f, idx) => {
      const c = getViewportCenterWorld();
      addFileAttachment(f, { x: c.x + idx * 30, y: c.y + idx * 30 });
    });
  });

  document.getElementById("btn-add-shape").addEventListener("click", (e) => {
    e.stopPropagation();
    closeAllMobilePopups(shapePicker);
    shapePicker.classList.toggle("hidden");
  });
  shapePicker.querySelectorAll(".shape-opt").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setTool("select");
      shapePicker.classList.add("hidden");
      addShapeItem(btn.dataset.shape);
    });
  });

  document.getElementById("btn-add-mindmap").addEventListener("click", () => {
    setTool("select");
    closeAllMobilePopups();
    addMindmapItem();
  });

  // Top bar buttons
  document.getElementById("btn-undo").addEventListener("click", undo);
  document.getElementById("btn-redo").addEventListener("click", redo);

  document.getElementById("btn-export-menu").addEventListener("click", (e) => {
    e.stopPropagation();
    exportMenu.classList.toggle("hidden");
  });
  document.getElementById("btn-export-png").addEventListener("click", () => {
    exportMenu.classList.add("hidden");
    exportPNG();
  });
  document.getElementById("btn-export-json").addEventListener("click", () => {
    exportMenu.classList.add("hidden");
    exportJSON();
  });
  document.getElementById("btn-import-json").addEventListener("click", () => {
    exportMenu.classList.add("hidden");
    inputImportJson.value = "";
    inputImportJson.click();
  });
  inputImportJson.addEventListener("change", () => {
    if (inputImportJson.files[0]) importJSONFile(inputImportJson.files[0]);
  });
  document.getElementById("btn-clear-canvas").addEventListener("click", () => {
    exportMenu.classList.add("hidden");
    if (!confirm(t("clearCanvasConfirm"))) return;
    for (const item of state.items) {
      const layer = getLayer(item.layerId);
      if (layer) {
        trash.unshift({
          id: uid("trash"),
          layer: deepClone(layer),
          item: deepClone(item),
          deletedAt: Date.now(),
        });
      }
    }
    state.items = [];
    state.layers = [];
    selectedId = null;
    editingId = null;
    pushHistory();
    renderAll();
    renderTrash();
    scheduleSave();
    showToast(t("clearedToast"));
  });

  // Layers toggle
  btnToggleLayers.addEventListener("click", () => {
    const collapsed = layersPanel.classList.toggle("collapsed");
    btnToggleLayers.classList.toggle("active", !collapsed);
  });
  document.getElementById("btn-close-layers").addEventListener("click", () => {
    layersPanel.classList.add("collapsed");
    btnToggleLayers.classList.remove("active");
  });

  // Zoom bar
  document.getElementById("btn-zoom-in").addEventListener("click", () => setZoom(state.camera.zoom * 1.2));
  document.getElementById("btn-zoom-out").addEventListener("click", () => setZoom(state.camera.zoom / 1.2));
  document.getElementById("btn-zoom-reset").addEventListener("click", () => setZoom(1));
  document.getElementById("btn-fit-content").addEventListener("click", fitToContent);

  // Dark / Light mode toggle
  const THEME_KEY = "infinite_canvas_theme";

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    if (iconMoonTop) iconMoonTop.classList.toggle("hidden", isDark);
    if (iconSunTop) iconSunTop.classList.toggle("hidden", !isDark);
    if (btnThemeToggleTop) btnThemeToggleTop.title = isDark ? t("lightMode") : t("darkMode");
    updateCameraTransform();
    renderWorld();
  }

  applyTheme(localStorage.getItem(THEME_KEY) || "light");

  if (btnThemeToggleTop) {
    btnThemeToggleTop.addEventListener("click", () => {
      const next = document.body.classList.contains("dark-mode") ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  if (btnLangToggleTop) {
    btnLangToggleTop.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "sk" : "en");
    });
  }

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".mobile-popup, .mobile-top-popup, .mobile-dock, .mobile-top-bar, .dropdown-wrap")) {
      closeAllMobilePopups();
    }
    if (!e.target.closest("#bg-choice-popover, #ctx-bg-trigger")) {
      removeBgChoicePopover();
    }
  });

  // ===========================
  // STARTER WELCOME ITEMS (English by default)
  // ===========================
  function seedStarterContent() {
    const rect = viewport.getBoundingClientRect();
    state.camera = { x: rect.width / 2, y: rect.height / 2, zoom: 1 };

    const l1 = { id: uid("layer"), name: "Welcome", visible: true, locked: false };
    const l2 = { id: uid("layer"), name: "Quick tips", visible: true, locked: false };
    const l3 = { id: uid("layer"), name: "Sample mind map", visible: true, locked: false };

    const rootId = uid("mm");
    state.layers = [l1, l2, l3];
    state.items = [
      {
        id: uid("item"),
        layerId: l1.id,
        type: "text",
        x: -360,
        y: -230,
        w: 440,
        h: 96,
        rotation: 0,
        locked: false,
        text: "Welcome to Infinite Canvas ✨\nEverything saves automatically.",
        fontSize: 28,
        fontFamily: "Inter, sans-serif",
        fontWeight: "700",
        fontStyle: "normal",
        textDecoration: "none",
        textAlign: "left",
        color: document.body.classList.contains("dark-mode") ? "#f8fafc" : "#0f172a",
        autoColor: true,
        bgColor: "transparent",
      },
      {
        id: uid("item"),
        layerId: l2.id,
        type: "shape",
        shapeType: "sticky",
        x: -360,
        y: -90,
        w: 225,
        h: 210,
        rotation: -3,
        locked: false,
        fill: "#fef08a",
        stroke: "#eab308",
        strokeWidth: 2,
        text: "Tips:\n• Scroll to zoom\n• Space + drag to pan\n• Double-click to edit text",
        color: "#1e293b",
        fontSize: 14,
      },
      {
        id: uid("item"),
        layerId: l3.id,
        type: "mindmap",
        x: -90,
        y: -110,
        w: 490,
        h: 290,
        rotation: 0,
        locked: false,
        accent: "#2563eb",
        nodes: [
          { id: rootId, parentId: null, text: "Your project", x: 115, y: 145 },
          { id: uid("mm"), parentId: rootId, text: "Text & notes", x: 365, y: 65 },
          { id: uid("mm"), parentId: rootId, text: "Images & files", x: 375, y: 145 },
          { id: uid("mm"), parentId: rootId, text: "Export PNG / JSON", x: 365, y: 225 },
        ],
      },
    ];
    layerCounters = { text: 1, image: 0, shape: 1, mindmap: 1, file: 0, drawing: 0, link: 0 };
  }

  // Bind top-left project name input (used as export filename)
  if (activeCanvasNameInput) {
    activeCanvasNameInput.addEventListener("input", () => {
      projectName = activeCanvasNameInput.value;
      scheduleSave();
    });
    activeCanvasNameInput.addEventListener("blur", () => {
      projectName = activeCanvasNameInput.value.trim();
      activeCanvasNameInput.value = getDisplayProjectName();
      scheduleSave();
    });
    activeCanvasNameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === "Escape") {
        activeCanvasNameInput.blur();
      }
    });
  }

  // Bind bottom-right vertical canvases popup menu
  if (btnCanvasesMenu) {
    btnCanvasesMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = canvasesPopover?.classList.contains("hidden");
      closeAllMobilePopups();
      if (willOpen) {
        canvasesPopover?.classList.remove("hidden");
        renderCanvasSwitcher();
      }
    });
  }

  // Bind new canvas & language toggle buttons
  if (btnAddCanvas) {
    btnAddCanvas.addEventListener("click", (e) => {
      e.stopPropagation();
      addCanvas();
      canvasesPopover?.classList.add("hidden");
    });
  }
  if (btnLangToggle) {
    btnLangToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "sk" : "en");
    });
  }

  // ===========================
  // INIT
  // ===========================
  async function init() {
    applyLanguage(currentLang);
    const saved = await loadFromStorage();
    if (saved && saved.version === 2 && Array.isArray(saved.canvases) && saved.canvases.length > 0) {
      if (typeof saved.projectName === "string") projectName = saved.projectName;
      canvases = saved.canvases.slice(0, MAX_CANVASES);
      activeCanvasId = canvases.some((c) => c.id === saved.activeCanvasId)
        ? saved.activeCanvasId
        : canvases[0].id;
      const cur = canvases.find((c) => c.id === activeCanvasId);
      state.camera = cur.camera || { x: viewport.clientWidth / 2, y: viewport.clientHeight / 2, zoom: 1 };
      state.layers = cur.layers || [];
      state.items = cur.items || [];
      layerCounters = cur.layerCounters || { text: 0, image: 0, shape: 0, mindmap: 0, file: 0, drawing: 0, link: 0 };
    } else if (saved && Array.isArray(saved.items) && Array.isArray(saved.layers)) {
      // Migrate legacy single-canvas save to Canvas 1
      const c1 = {
        id: uid("canvas"),
        name: `${t("canvasNameDefault")} 1`,
        camera: saved.camera || { x: viewport.clientWidth / 2, y: viewport.clientHeight / 2, zoom: 1 },
        layers: saved.layers || [],
        items: saved.items || [],
        layerCounters: saved.layerCounters || { text: 0, image: 0, shape: 0, mindmap: 0, file: 0, drawing: 0, link: 0 },
      };
      canvases = [c1];
      activeCanvasId = c1.id;
      state.camera = c1.camera;
      state.layers = c1.layers;
      state.items = c1.items;
      layerCounters = c1.layerCounters;
      saveToStorage();
    } else {
      seedStarterContent();
      const c1 = {
        id: uid("canvas"),
        name: `${t("canvasNameDefault")} 1`,
        camera: { ...state.camera },
        layers: state.layers,
        items: state.items,
        layerCounters: { ...layerCounters },
      };
      canvases = [c1];
      activeCanvasId = c1.id;
      saveToStorage();
    }
    pushHistory();
    renderAll();
    renderCanvasSwitcher();
  }

  init();
})();

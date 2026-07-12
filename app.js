const mapElement = document.querySelector("#map");
const flagCanvas = document.querySelector("#flagCanvas");
const flagContext = flagCanvas.getContext("2d", { willReadFrequently: true });
const referenceCanvas = document.querySelector("#referenceCanvas");
const referenceContext = referenceCanvas.getContext("2d", { willReadFrequently: true });

const startRoundButton = document.querySelector("#startRoundButton");
const nextRoundButton = document.querySelector("#nextRoundButton");
const submitButton = document.querySelector("#submitButton");
const clearButton = document.querySelector("#clearButton");
const undoButton = document.querySelector("#undoButton");
const endGameButton = document.querySelector("#endGameButton");
const penToolButton = document.querySelector("#penTool");
const eraserToolButton = document.querySelector("#eraserTool");
const moveToolButton = document.querySelector("#moveTool");
const rulerToolButton = document.querySelector("#rulerTool");
const circleToolButton = document.querySelector("#circleTool");
const rectangleToolButton = document.querySelector("#rectangleTool");
const bucketToolButton = document.querySelector("#bucketTool");
const brushSizeInput = document.querySelector("#brushSize");
const colorWheel = document.querySelector("#colorWheel");
const colorWheelHandle = document.querySelector("#colorWheelHandle");
const colorLightnessInput = document.querySelector("#colorLightness");
const colorSwatch = document.querySelector("#colorSwatch");
const colorValue = document.querySelector("#colorValue");
const colorWheelContext = colorWheel.getContext("2d");
const flightStatus = document.querySelector("#flightStatus");
const challengeTitle = document.querySelector("#challengeTitle");
const challengeHint = document.querySelector("#challengeHint");
const resultPanel = document.querySelector("#resultPanel");
const totalScoreElement = document.querySelector("#totalScore");
const scoreForm = document.querySelector("#scoreForm");
const playerNameInput = document.querySelector("#playerNameInput");
const finalScoreText = document.querySelector("#finalScoreText");
const leaderboardList = document.querySelector("#leaderboardList");

let activeColor = "#0057b7";
let pickerHue = 210;
let pickerSaturation = 100;
let pickerLightness = 36;

const leaderboardStorageKey = "flyflagLeaderboard";

let countries = [
  {
    name: "Sverige",
    capital: "Stockholm",
    x: 0.515,
    y: 0.255,
    lat: 59.3293,
    lng: 18.0686,
    hint: "Blå botten med ett gult nordiskt kors.",
    drawFlag: drawSweden,
  },
  {
    name: "Danmark",
    capital: "Köpenhamn",
    x: 0.505,
    y: 0.32,
    lat: 55.6761,
    lng: 12.5683,
    hint: "Röd botten med ett vitt nordiskt kors.",
    drawFlag: drawDenmark,
  },
  {
    name: "Finland",
    capital: "Helsingfors",
    x: 0.545,
    y: 0.245,
    lat: 60.1699,
    lng: 24.9384,
    hint: "Vit botten med ett blått nordiskt kors.",
    drawFlag: drawFinland,
  },
  {
    name: "Japan",
    capital: "Tokyo",
    x: 0.82,
    y: 0.43,
    lat: 35.6762,
    lng: 139.6503,
    hint: "Vit botten med en röd cirkel i mitten.",
    drawFlag: drawJapan,
  },
  {
    name: "Frankrike",
    capital: "Paris",
    x: 0.48,
    y: 0.39,
    lat: 48.8566,
    lng: 2.3522,
    hint: "Tre lodräta fält: blått, vitt och rött.",
    drawFlag: drawFrance,
  },
  {
    name: "Italien",
    capital: "Rom",
    x: 0.515,
    y: 0.45,
    lat: 41.9028,
    lng: 12.4964,
    hint: "Tre lodräta fält: grönt, vitt och rött.",
    drawFlag: drawItaly,
  },
  {
    name: "Tyskland",
    capital: "Berlin",
    x: 0.51,
    y: 0.36,
    lat: 52.52,
    lng: 13.405,
    hint: "Tre vågräta fält: svart, rött och gult.",
    drawFlag: drawGermany,
  },
  {
    name: "Ukraina",
    capital: "Kyiv",
    x: 0.56,
    y: 0.38,
    lat: 50.4501,
    lng: 30.5234,
    hint: "Blått över gult.",
    drawFlag: drawUkraine,
  },
  {
    name: "Polen",
    capital: "Warszawa",
    x: 0.53,
    y: 0.36,
    lat: 52.2297,
    lng: 21.0122,
    hint: "Vitt över rött.",
    drawFlag: drawPoland,
  },
  {
    name: "Brasilien",
    capital: "Brasília",
    x: 0.36,
    y: 0.68,
    lat: -15.7939,
    lng: -47.8828,
    hint: "Grön botten, gul diamant och blå cirkel.",
    drawFlag: drawBrazil,
  },
  {
    name: "Argentina",
    capital: "Buenos Aires",
    x: 0.31,
    y: 0.78,
    lat: -34.6037,
    lng: -58.3816,
    hint: "Ljusblått, vitt och ljusblått med en sol i mitten.",
    drawFlag: drawArgentina,
  },
  {
    name: "Kanada",
    capital: "Ottawa",
    x: 0.22,
    y: 0.27,
    lat: 45.4215,
    lng: -75.6972,
    hint: "Röda fält på sidorna, vitt i mitten och ett lönnlöv.",
    drawFlag: drawCanada,
  },
];

const fallbackCountries = countries;

const worldShapes = [
  {
    name: "Nordamerika",
    points: [
      [0.06, 0.26],
      [0.1, 0.18],
      [0.18, 0.13],
      [0.28, 0.15],
      [0.34, 0.22],
      [0.33, 0.31],
      [0.27, 0.35],
      [0.24, 0.43],
      [0.18, 0.44],
      [0.12, 0.39],
      [0.08, 0.34],
    ],
  },
  {
    name: "Centralamerika",
    points: [
      [0.23, 0.44],
      [0.29, 0.45],
      [0.33, 0.49],
      [0.31, 0.53],
      [0.25, 0.5],
    ],
  },
  {
    name: "Sydamerika",
    points: [
      [0.32, 0.52],
      [0.39, 0.56],
      [0.42, 0.66],
      [0.38, 0.81],
      [0.34, 0.9],
      [0.29, 0.77],
      [0.26, 0.63],
    ],
  },
  {
    name: "Grönland",
    points: [
      [0.33, 0.1],
      [0.43, 0.08],
      [0.48, 0.14],
      [0.44, 0.22],
      [0.35, 0.2],
    ],
  },
  {
    name: "Europa",
    points: [
      [0.45, 0.29],
      [0.5, 0.22],
      [0.58, 0.25],
      [0.6, 0.34],
      [0.55, 0.41],
      [0.48, 0.4],
      [0.43, 0.35],
    ],
  },
  {
    name: "Afrika",
    points: [
      [0.49, 0.42],
      [0.59, 0.43],
      [0.66, 0.57],
      [0.62, 0.75],
      [0.54, 0.84],
      [0.48, 0.68],
      [0.45, 0.52],
    ],
  },
  {
    name: "Asien",
    points: [
      [0.58, 0.25],
      [0.68, 0.2],
      [0.82, 0.25],
      [0.93, 0.34],
      [0.9, 0.48],
      [0.79, 0.54],
      [0.68, 0.5],
      [0.6, 0.4],
    ],
  },
  {
    name: "Australien",
    points: [
      [0.76, 0.69],
      [0.86, 0.67],
      [0.92, 0.77],
      [0.85, 0.86],
      [0.75, 0.8],
    ],
  },
];

let activeTool = "pen";
let isDrawing = false;
let activeCountry = null;
let previousCountry = countries[0];
let plane = {
  x: previousCountry.x,
  y: previousCountry.y,
  lat: previousCountry.lat,
  lng: previousCountry.lng,
  angle: 0,
};
let flightRoute = null;
let gameMap = null;
let planeMarker = null;
let routeLine = null;
let destinationCircle = null;
const countryMarkers = new Map();
let totalScore = 0;
let roundStarted = false;
let gameEnded = false;
let lastDrawPoint = null;
let shapeStartPoint = null;
let shapeSnapshot = null;
let moveState = null;
let lastPointerInputAt = 0;
let pointerInputActive = false;
const undoStack = [];
const maxUndoSteps = 30;
const flagBlobCache = new Map();
const FLAG_PREFETCH_CONCURRENCY = 8;
const RECENT_COUNTRY_COOLDOWN = 50;
const recentlyVisitedKeys = [];
const recentlyVisitedSet = new Set();

async function setupGame() {
  createColorPicker();
  await loadCountries();
  void prefetchAllFlags();
  setupMap();
  clearFlagCanvas();
  setDrawingEnabled(false);
  updateUndoButton();
  renderLeaderboard();

  startRoundButton.addEventListener("click", startRound);
  nextRoundButton.addEventListener("click", startRound);
  submitButton.addEventListener("click", scoreFlag);
  endGameButton.addEventListener("click", endGame);
  scoreForm.addEventListener("submit", saveLeaderboardScore);
  clearButton.addEventListener("click", () => {
    saveUndoState();
    clearFlagCanvas();
  });
  undoButton.addEventListener("click", undoCanvas);
  penToolButton.addEventListener("click", () => selectTool("pen"));
  eraserToolButton.addEventListener("click", () => selectTool("eraser"));
  moveToolButton.addEventListener("click", () => selectTool("move"));
  rulerToolButton.addEventListener("click", () => selectTool("ruler"));
  circleToolButton.addEventListener("click", () => selectTool("circle"));
  rectangleToolButton.addEventListener("click", () => selectTool("rectangle"));
  bucketToolButton.addEventListener("click", () => selectTool("bucket"));

  flagCanvas.addEventListener("pointerdown", startDrawing);
  window.addEventListener("pointermove", draw);
  window.addEventListener("pointerup", stopDrawing);
  window.addEventListener("pointercancel", stopDrawing);

  flagCanvas.addEventListener("mousedown", startMouseDrawing);
  window.addEventListener("mousemove", drawWithMouse);
  window.addEventListener("mouseup", stopMouseDrawing);
}

const COUNTRIES_NOW_BASE_URL = "https://countriesnow.space/api/v0.1/countries";
const swedishCountryNames = new Intl.DisplayNames(["sv"], { type: "region" });

async function loadCountries() {
  flightStatus.textContent = "Laddar alla länder...";

  try {
    const [capitalsResponse, positionsResponse] = await Promise.all([
      fetch(`${COUNTRIES_NOW_BASE_URL}/capital`),
      fetch(`${COUNTRIES_NOW_BASE_URL}/positions`),
    ]);

    if (!capitalsResponse.ok || !positionsResponse.ok) {
      throw new Error("Country API failed");
    }

    const capitalsData = await capitalsResponse.json();
    const positionsData = await positionsResponse.json();

    if (capitalsData.error || positionsData.error) {
      throw new Error("Country API returned error");
    }

    const positionsByIso2 = new Map(
      positionsData.data.map((entry) => [entry.iso2, entry]),
    );

    const loadedCountries = capitalsData.data
      .map((entry) => toGameCountryFromApi(entry, positionsByIso2.get(entry.iso2)))
      .filter(Boolean)
      .sort((first, second) => first.name.localeCompare(second.name, "sv"));

    if (loadedCountries.length > 0) {
      countries = loadedCountries;
      setStartingCountry();
      flightStatus.textContent = `${countries.length} länder laddade. Tryck på start för att lyfta.`;
      return;
    }
  } catch {
    countries = fallbackCountries;
  }

  previousCountry = countries[0];
  plane = {
    x: previousCountry.x,
    y: previousCountry.y,
    lat: previousCountry.lat,
    lng: previousCountry.lng,
    angle: 0,
  };
  resetRecentlyVisitedCountries();
  rememberVisitedCountry(previousCountry);
  flightStatus.textContent =
    "Kunde inte ladda alla länder just nu. Använder den inbyggda landlistan.";
}

function setStartingCountry() {
  previousCountry =
    countries.find((country) => country.code === "SE") ??
    countries.find((country) => country.name === "Sverige") ??
    countries[0];
  plane = {
    x: previousCountry.x,
    y: previousCountry.y,
    lat: previousCountry.lat,
    lng: previousCountry.lng,
    angle: 0,
  };
  resetRecentlyVisitedCountries();
  rememberVisitedCountry(previousCountry);
}

function toGameCountryFromApi(capitalEntry, positionEntry) {
  if (!capitalEntry?.capital || !positionEntry) {
    return null;
  }

  const lat = Number(positionEntry.lat);
  const lng = Number(positionEntry.long);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null;
  }

  const code = capitalEntry.iso2;
  const name = swedishCountryNames.of(code) ?? capitalEntry.name;

  return {
    name,
    capital: capitalEntry.capital,
    lat,
    lng,
    x: (lng + 180) / 360,
    y: (90 - lat) / 180,
    hint: `Rita flaggan för ${name}.`,
    flagUrl: `https://flagcdn.com/w320/${code.toLowerCase()}.png`,
    code,
  };
}

function createColorPicker() {
  drawColorWheel();
  syncColorPickerUi();

  colorWheel.addEventListener("pointerdown", (event) => {
    colorWheel.setPointerCapture(event.pointerId);
    pickColorFromWheelPoint(event.clientX, event.clientY);
  });

  colorWheel.addEventListener("pointermove", (event) => {
    if (!colorWheel.hasPointerCapture(event.pointerId)) {
      return;
    }

    pickColorFromWheelPoint(event.clientX, event.clientY);
  });

  colorWheel.addEventListener("pointerup", (event) => {
    if (colorWheel.hasPointerCapture(event.pointerId)) {
      colorWheel.releasePointerCapture(event.pointerId);
    }
  });

  colorWheel.addEventListener("pointercancel", (event) => {
    if (colorWheel.hasPointerCapture(event.pointerId)) {
      colorWheel.releasePointerCapture(event.pointerId);
    }
  });

  colorLightnessInput.addEventListener("input", () => {
    pickerLightness = Number(colorLightnessInput.value);
    drawColorWheel();
    syncColorPickerUi();
  });
}

function drawColorWheel() {
  const size = colorWheel.width;
  const center = size / 2;
  const radius = size / 2 - 4;
  const imageData = colorWheelContext.createImageData(size, size);
  const pixels = imageData.data;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const dx = x - center + 0.5;
      const dy = y - center + 0.5;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const index = (y * size + x) * 4;

      if (distance > radius) {
        pixels[index + 3] = 0;
        continue;
      }

      const hue = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
      const saturation = (distance / radius) * 100;
      const [red, green, blue] = hslToRgb(hue, saturation, pickerLightness);

      pixels[index] = red;
      pixels[index + 1] = green;
      pixels[index + 2] = blue;
      pixels[index + 3] = 255;
    }
  }

  colorWheelContext.putImageData(imageData, 0, 0);
  colorWheelContext.beginPath();
  colorWheelContext.arc(center, center, radius, 0, Math.PI * 2);
  colorWheelContext.strokeStyle = "rgba(16, 32, 51, 0.12)";
  colorWheelContext.lineWidth = 1;
  colorWheelContext.stroke();
}

function pickColorFromWheelPoint(clientX, clientY) {
  const rect = colorWheel.getBoundingClientRect();
  const scaleX = colorWheel.width / rect.width;
  const scaleY = colorWheel.height / rect.height;
  const x = (clientX - rect.left) * scaleX;
  const y = (clientY - rect.top) * scaleY;
  const center = colorWheel.width / 2;
  const maxRadius = colorWheel.width / 2 - 4;
  const dx = x - center;
  const dy = y - center;
  const distance = Math.min(Math.sqrt(dx * dx + dy * dy), maxRadius);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

  pickerHue = (angle + 360) % 360;
  pickerSaturation = (distance / maxRadius) * 100;
  syncColorPickerUi();
}

function syncColorPickerUi() {
  activeColor = hslToHex(pickerHue, pickerSaturation, pickerLightness);
  colorSwatch.style.background = activeColor;
  colorValue.textContent = activeColor;
  colorWheelHandle.style.background = activeColor;
  colorLightnessInput.value = String(Math.round(pickerLightness));
  updateWheelHandlePosition();
}

function updateWheelHandlePosition() {
  const maxRadius = colorWheel.width / 2 - 4;
  const distance = (pickerSaturation / 100) * maxRadius;
  const angleRadians = (pickerHue * Math.PI) / 180;
  const center = colorWheel.width / 2;
  const x = center + Math.cos(angleRadians) * distance;
  const y = center + Math.sin(angleRadians) * distance;

  colorWheelHandle.style.left = `${(x / colorWheel.width) * 100}%`;
  colorWheelHandle.style.top = `${(y / colorWheel.height) * 100}%`;
}

function hslToHex(hue, saturation, lightness) {
  const [red, green, blue] = hslToRgb(hue, saturation, lightness);
  return rgbToHex(red, green, blue);
}

function hslToRgb(hue, saturation, lightness) {
  const normalizedSaturation = saturation / 100;
  const normalizedLightness = lightness / 100;
  const chroma = (1 - Math.abs(2 * normalizedLightness - 1)) * normalizedSaturation;
  const intermediate = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const match = normalizedLightness - chroma / 2;
  let red = 0;
  let green = 0;
  let blue = 0;

  if (hue < 60) {
    red = chroma;
    green = intermediate;
  } else if (hue < 120) {
    red = intermediate;
    green = chroma;
  } else if (hue < 180) {
    green = chroma;
    blue = intermediate;
  } else if (hue < 240) {
    green = intermediate;
    blue = chroma;
  } else if (hue < 300) {
    red = intermediate;
    blue = chroma;
  } else {
    red = chroma;
    blue = intermediate;
  }

  return [
    Math.round((red + match) * 255),
    Math.round((green + match) * 255),
    Math.round((blue + match) * 255),
  ];
}

function rgbToHex(red, green, blue) {
  return `#${[red, green, blue]
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("")}`;
}

function selectTool(tool) {
  activeTool = tool;
  penToolButton.classList.toggle("is-active", tool === "pen");
  eraserToolButton.classList.toggle("is-active", tool === "eraser");
  moveToolButton.classList.toggle("is-active", tool === "move");
  rulerToolButton.classList.toggle("is-active", tool === "ruler");
  circleToolButton.classList.toggle("is-active", tool === "circle");
  rectangleToolButton.classList.toggle("is-active", tool === "rectangle");
  bucketToolButton.classList.toggle("is-active", tool === "bucket");
  updateCanvasCursor();
}

function startRound() {
  if (gameEnded) {
    resetGameSession();
  }

  const destination = pickNextCountry();
  activeCountry = destination;
  roundStarted = true;
  gameEnded = false;
  submitButton.disabled = true;
  nextRoundButton.disabled = true;
  startRoundButton.disabled = true;
  endGameButton.disabled = false;
  scoreForm.hidden = true;
  resultPanel.textContent = "Spänn fast dig. Planet lyfter nu.";
  challengeTitle.textContent = "På väg...";
  challengeHint.textContent = "Följ flygrutten på kartan och se var planet landar.";
  clearFlagCanvas();
  undoStack.length = 0;
  updateUndoButton();
  setDrawingEnabled(false);
  animateFlight(previousCountry, destination);
}

function pickNextCountry() {
  let availableCountries = countries.filter(
    (country) => !recentlyVisitedSet.has(getCountryKey(country)),
  );

  if (availableCountries.length === 0) {
    availableCountries = countries.filter((country) => country !== previousCountry);
  }

  return availableCountries[Math.floor(Math.random() * availableCountries.length)];
}

function rememberVisitedCountry(country) {
  const key = getCountryKey(country);

  if (!key) {
    return;
  }

  if (recentlyVisitedSet.has(key)) {
    const existingIndex = recentlyVisitedKeys.indexOf(key);

    if (existingIndex !== -1) {
      recentlyVisitedKeys.splice(existingIndex, 1);
    }

    recentlyVisitedSet.delete(key);
  }

  recentlyVisitedKeys.push(key);
  recentlyVisitedSet.add(key);

  while (recentlyVisitedKeys.length > RECENT_COUNTRY_COOLDOWN) {
    const oldestKey = recentlyVisitedKeys.shift();
    recentlyVisitedSet.delete(oldestKey);
  }
}

function resetRecentlyVisitedCountries() {
  recentlyVisitedKeys.length = 0;
  recentlyVisitedSet.clear();
}

function resetGameSession() {
  totalScore = 0;
  totalScoreElement.textContent = "0";
  gameEnded = false;
  activeCountry = null;
  flightRoute = null;
  scoreForm.hidden = true;
  playerNameInput.value = "";
  resetRecentlyVisitedCountries();
  rememberVisitedCountry(previousCountry);
  setIconButtonLabel(startRoundButton, "Starta spelet");
  resultPanel.textContent = "Nytt spel startat. Tryck på start för att lyfta.";
  clearFlagCanvas();
  undoStack.length = 0;
  updateUndoButton();
  setDrawingEnabled(false);
  renderMap();
}

function setIconButtonLabel(button, label) {
  button.setAttribute("aria-label", label);
  button.title = label;

  const hiddenLabel = button.querySelector(".visually-hidden");

  if (hiddenLabel) {
    hiddenLabel.textContent = label;
  }
}

function setupMap() {
  if (!window.L) {
    mapElement.textContent = "Kartan kunde inte laddas. Kontrollera internetanslutningen.";
    return;
  }

  gameMap = L.map(mapElement, {
    attributionControl: true,
    maxBounds: [
      [-85, -190],
      [85, 190],
    ],
    maxBoundsViscosity: 0.8,
    worldCopyJump: true,
  }).setView([22, 10], 2);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 6,
    minZoom: 2,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(gameMap);

  countries.forEach((country) => {
    const marker = L.marker([country.lat, country.lng], {
      title: `${country.capital}, ${country.name}`,
      icon: createCountryIcon(false),
    })
      .bindTooltip(`${country.capital}, ${country.name}`, {
        direction: "top",
        offset: [0, -14],
      })
      .addTo(gameMap);
    countryMarkers.set(getCountryKey(country), marker);
  });

  planeMarker = L.marker([previousCountry.lat, previousCountry.lng], {
    icon: createPlaneIcon(0),
    interactive: false,
    zIndexOffset: 1000,
  }).addTo(gameMap);

  setTimeout(() => gameMap.invalidateSize(), 0);
}

function createCountryIcon(isActive) {
  return L.divIcon({
    className: "",
    html: `<span class="country-marker${isActive ? " is-active" : ""}"></span>`,
    iconSize: isActive ? [28, 28] : [12, 12],
    iconAnchor: isActive ? [14, 14] : [6, 6],
  });
}

function createPlaneIcon(angle) {
  return L.divIcon({
    className: "",
    html: `
      <span class="plane-marker" style="transform: rotate(${angle}deg)">
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <path fill="#ffffff" stroke="#102033" stroke-width="4" stroke-linejoin="round" d="M48 5c5 0 8 4 8 10v24l31 18c3 2 5 5 5 8v8L56 62v16l13 9v5L48 86 27 92v-5l13-9V62L4 73v-8c0-3 2-6 5-8l31-18V15c0-6 3-10 8-10z"/>
          <path fill="#2e7cf6" d="M44 17h8v22h-8z"/>
          <path fill="#ff8a00" d="M44 48h8v9h-8z"/>
          <circle cx="48" cy="13" r="3" fill="#102033"/>
        </svg>
      </span>
    `,
    iconSize: [46, 46],
    iconAnchor: [23, 23],
  });
}

function updateMapMarkers() {
  if (!gameMap) {
    return;
  }

  countries.forEach((country) => {
    countryMarkers.get(getCountryKey(country))?.setIcon(createCountryIcon(country === activeCountry && roundStarted));
  });
}

function getCountryKey(country) {
  return country.code ?? country.name;
}

function animateFlight(fromCountry, toCountry) {
  const start = { lat: fromCountry.lat, lng: fromCountry.lng };
  const end = { lat: toCountry.lat, lng: toCountry.lng };
  const duration = 2400;
  const startTime = performance.now();
  flightRoute = { from: start, to: end, progress: 0 };
  updateMapMarkers();
  renderMap();

  if (gameMap) {
    const bounds = L.latLngBounds([start.lat, start.lng], [end.lat, end.lng]).pad(0.45);
    gameMap.fitBounds(bounds, { animate: true, duration: 0.8, maxZoom: 4 });
  }

  function frame(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = easeInOutCubic(progress);
    const arc = Math.sin(progress * Math.PI) * 18;
    flightRoute.progress = eased;

    plane.lat = start.lat + (end.lat - start.lat) * eased + arc;
    plane.lng = start.lng + (end.lng - start.lng) * eased;
    plane.angle = getBearing(start.lat, start.lng, end.lat, end.lng);

    flightStatus.textContent = `Flyger mot ${toCountry.capital}, ${toCountry.name}...`;
    renderMap();

    if (progress < 1) {
      requestAnimationFrame(frame);
      return;
    }

    plane.lat = end.lat;
    plane.lng = end.lng;
    flightRoute.progress = 1;
    previousCountry = toCountry;
    rememberVisitedCountry(toCountry);
    flightStatus.textContent = `Landat i ${toCountry.capital}, ${toCountry.name}!`;
    challengeTitle.textContent = `Rita flaggan för ${toCountry.name}`;
    challengeHint.textContent = toCountry.hint;
    resultPanel.innerHTML =
      "Planet har landat. Rita flaggan så gott du kan och klicka på <strong>Kontrollera flaggan</strong>.";
    submitButton.disabled = false;
    startRoundButton.disabled = true;
    setDrawingEnabled(true);
    renderMap();
  }

  requestAnimationFrame(frame);
}

function renderMap() {
  if (!gameMap || !planeMarker) {
    return;
  }

  planeMarker.setLatLng([plane.lat, plane.lng]);
  planeMarker.setIcon(createPlaneIcon(plane.angle));
  updateMapMarkers();

  if (routeLine) {
    routeLine.remove();
  }

  if (destinationCircle) {
    destinationCircle.remove();
    destinationCircle = null;
  }

  if (flightRoute) {
    const routePoints = buildRoutePoints(flightRoute.from, flightRoute.to, flightRoute.progress);
    routeLine = L.polyline(routePoints, {
      color: "#ff8a00",
      weight: 4,
      opacity: 0.9,
      dashArray: "8 8",
    }).addTo(gameMap);
  }

  if (activeCountry && flightRoute?.progress === 1) {
    destinationCircle = L.circleMarker([activeCountry.lat, activeCountry.lng], {
      radius: 24,
      color: "#ffffff",
      weight: 4,
      fillColor: "#ff4d00",
      fillOpacity: 0.2,
    })
      .bindTooltip(`${activeCountry.capital}, ${activeCountry.name}`, {
        permanent: true,
        direction: "top",
        className: "destination-label",
      })
      .addTo(gameMap);
  }
}

function buildRoutePoints(from, to, progress) {
  const points = [];
  const steps = Math.max(2, Math.ceil(32 * progress));

  for (let step = 0; step <= steps; step += 1) {
    const ratio = (step / steps) * progress;
    const arc = Math.sin(ratio * Math.PI) * 18;
    points.push([
      from.lat + (to.lat - from.lat) * ratio + arc,
      from.lng + (to.lng - from.lng) * ratio,
    ]);
  }

  return points;
}

function getBearing(startLat, startLng, endLat, endLng) {
  const startLatRad = toRadians(startLat);
  const endLatRad = toRadians(endLat);
  const deltaLngRad = toRadians(endLng - startLng);
  const y = Math.sin(deltaLngRad) * Math.cos(endLatRad);
  const x =
    Math.cos(startLatRad) * Math.sin(endLatRad) -
    Math.sin(startLatRad) * Math.cos(endLatRad) * Math.cos(deltaLngRad);
  return ((Math.atan2(y, x) * 180) / Math.PI + 90 + 360) % 360;
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function drawMapGrid(width, height) {
  mapContext.save();
  mapContext.strokeStyle = "rgba(255, 255, 255, 0.28)";
  mapContext.lineWidth = 1;

  for (let x = 80; x < width; x += 80) {
    mapContext.beginPath();
    mapContext.moveTo(x, 0);
    mapContext.lineTo(x, height);
    mapContext.stroke();
  }

  for (let y = 65; y < height; y += 65) {
    mapContext.beginPath();
    mapContext.moveTo(0, y);
    mapContext.lineTo(width, y);
    mapContext.stroke();
  }

  mapContext.restore();
}

function drawLandMasses(width, height) {
  worldShapes.forEach((shape, index) => {
    mapContext.beginPath();
    shape.points.forEach(([x, y], pointIndex) => {
      const pointX = x * width;
      const pointY = y * height;
      if (pointIndex === 0) {
        mapContext.moveTo(pointX, pointY);
      } else {
        const previous = shape.points[pointIndex - 1];
        const controlX = ((previous[0] + x) / 2) * width;
        const controlY = ((previous[1] + y) / 2) * height;
        mapContext.quadraticCurveTo(controlX, controlY, pointX, pointY);
      }
    });
    mapContext.closePath();
    mapContext.fillStyle = index % 2 === 0 ? "#7fcf83" : "#68bd71";
    mapContext.strokeStyle = "rgba(24, 84, 54, 0.42)";
    mapContext.lineWidth = 2.5;
    mapContext.shadowColor = "rgba(25, 85, 55, 0.16)";
    mapContext.shadowBlur = 10;
    mapContext.shadowOffsetY = 4;
    mapContext.fill();
    mapContext.shadowColor = "transparent";
    mapContext.stroke();
  });
}

function drawMapLabels(width, height) {
  mapContext.save();
  mapContext.fillStyle = "rgba(16, 45, 70, 0.48)";
  mapContext.font = "700 15px system-ui, sans-serif";
  mapContext.textAlign = "center";
  mapContext.fillText("Nordamerika", width * 0.2, height * 0.24);
  mapContext.fillText("Sydamerika", width * 0.34, height * 0.67);
  mapContext.fillText("Europa", width * 0.52, height * 0.34);
  mapContext.fillText("Afrika", width * 0.55, height * 0.59);
  mapContext.fillText("Asien", width * 0.74, height * 0.38);
  mapContext.fillText("Australien", width * 0.84, height * 0.78);
  mapContext.restore();
}

function drawFlightRoute(width, height) {
  if (!flightRoute) {
    return;
  }

  const fromX = flightRoute.from.x * width;
  const fromY = flightRoute.from.y * height;
  const toX = flightRoute.to.x * width;
  const toY = flightRoute.to.y * height;
  const controlX = (fromX + toX) / 2;
  const controlY = (fromY + toY) / 2 - height * 0.18;

  mapContext.save();
  mapContext.setLineDash([10, 10]);
  mapContext.strokeStyle = "rgba(255, 255, 255, 0.85)";
  mapContext.lineWidth = 5;
  mapContext.beginPath();
  mapContext.moveTo(fromX, fromY);
  mapContext.quadraticCurveTo(controlX, controlY, toX, toY);
  mapContext.stroke();

  mapContext.setLineDash([]);
  mapContext.strokeStyle = "#ff8a00";
  mapContext.lineWidth = 3;
  mapContext.beginPath();
  mapContext.moveTo(fromX, fromY);
  mapContext.quadraticCurveTo(
    controlX,
    controlY,
    fromX + (toX - fromX) * flightRoute.progress,
    fromY + (toY - fromY) * flightRoute.progress,
  );
  mapContext.stroke();
  mapContext.restore();
}

function drawCountryPins(width, height) {
  countries.forEach((country) => {
    const x = country.x * width;
    const y = country.y * height;
    const isActive = country === activeCountry && roundStarted;

    mapContext.beginPath();
    mapContext.arc(x, y, isActive ? 9 : 5, 0, Math.PI * 2);
    mapContext.fillStyle = isActive ? "#ff4d00" : "#173852";
    mapContext.fill();
    mapContext.lineWidth = 2;
    mapContext.strokeStyle = "#ffffff";
    mapContext.stroke();

    if (isActive || country === previousCountry) {
      drawCountryLabel(country, x, y, isActive);
    }

    if (isActive) {
      mapContext.beginPath();
      mapContext.arc(x, y, 23, 0, Math.PI * 2);
      mapContext.strokeStyle = "rgba(255, 77, 0, 0.35)";
      mapContext.lineWidth = 7;
      mapContext.stroke();
    }
  });
}

function drawCountryLabel(country, x, y, isActive) {
  const label = isActive ? `${country.capital}, ${country.name}` : country.name;
  const padding = 8;
  mapContext.save();
  mapContext.font = `${isActive ? "800 17px" : "700 13px"} system-ui, sans-serif`;
  const textWidth = mapContext.measureText(label).width;
  const boxWidth = textWidth + padding * 2;
  const boxHeight = isActive ? 30 : 23;
  const boxX = Math.min(Math.max(x - boxWidth / 2, 8), mapCanvas.width - boxWidth - 8);
  const boxY = Math.max(y - 44, 8);

  mapContext.fillStyle = isActive ? "rgba(255, 255, 255, 0.96)" : "rgba(255, 255, 255, 0.78)";
  roundRect(mapContext, boxX, boxY, boxWidth, boxHeight, 10);
  mapContext.fill();
  mapContext.fillStyle = isActive ? "#102033" : "rgba(16, 32, 51, 0.7)";
  mapContext.textAlign = "center";
  mapContext.textBaseline = "middle";
  mapContext.fillText(label, boxX + boxWidth / 2, boxY + boxHeight / 2);
  mapContext.restore();
}

function drawLandingCallout(width, height) {
  if (!activeCountry || !roundStarted || !flightRoute || flightRoute.progress < 1) {
    return;
  }

  const x = activeCountry.x * width;
  const y = activeCountry.y * height;

  mapContext.save();
  mapContext.strokeStyle = "rgba(255, 77, 0, 0.18)";
  mapContext.lineWidth = 18;
  mapContext.beginPath();
  mapContext.arc(x, y, 42, 0, Math.PI * 2);
  mapContext.stroke();

  mapContext.strokeStyle = "rgba(255, 255, 255, 0.95)";
  mapContext.lineWidth = 4;
  mapContext.beginPath();
  mapContext.arc(x, y, 36, 0, Math.PI * 2);
  mapContext.stroke();
  mapContext.restore();
}

function drawPlane(width, height) {
  const x = plane.x * width;
  const y = plane.y * height;

  mapContext.save();
  mapContext.translate(x, y);
  mapContext.rotate(plane.angle);
  mapContext.fillStyle = "#ffffff";
  mapContext.strokeStyle = "#163f6f";
  mapContext.lineWidth = 2;

  mapContext.beginPath();
  mapContext.moveTo(22, 0);
  mapContext.lineTo(-15, -10);
  mapContext.lineTo(-8, 0);
  mapContext.lineTo(-15, 10);
  mapContext.closePath();
  mapContext.fill();
  mapContext.stroke();

  mapContext.beginPath();
  mapContext.moveTo(-2, 0);
  mapContext.lineTo(-18, -24);
  mapContext.lineTo(3, -8);
  mapContext.closePath();
  mapContext.fillStyle = "#ff8a00";
  mapContext.fill();
  mapContext.stroke();

  mapContext.beginPath();
  mapContext.moveTo(-2, 0);
  mapContext.lineTo(-18, 24);
  mapContext.lineTo(3, 8);
  mapContext.closePath();
  mapContext.fill();
  mapContext.stroke();

  mapContext.restore();
}

function startMouseDrawing(event) {
  if (pointerInputActive || Date.now() - lastPointerInputAt < 600) {
    return;
  }

  startDrawing(event);
}

function drawWithMouse(event) {
  if (pointerInputActive || Date.now() - lastPointerInputAt < 600) {
    return;
  }

  draw(event);
}

function stopMouseDrawing(event) {
  if (pointerInputActive || Date.now() - lastPointerInputAt < 600) {
    return;
  }

  stopDrawing(event);
}

function startDrawing(event) {
  if ("pointerId" in event) {
    lastPointerInputAt = Date.now();
    pointerInputActive = true;
  }

  if (!isCanvasEnabled()) {
    return;
  }

  event.preventDefault();
  const point = getCanvasPoint(event);

  if ("pointerId" in event && flagCanvas.setPointerCapture) {
    flagCanvas.setPointerCapture(event.pointerId);
  }

  if (activeTool === "bucket") {
    saveUndoState();
    floodFill(point, activeColor);
    return;
  }

  if (activeTool === "move") {
    const capturedRegion = captureMovableRegion(point);

    if (!capturedRegion) {
      return;
    }

    saveUndoState();
    moveState = capturedRegion;
    isDrawing = true;
    drawMovedRegion(point);
    return;
  }

  saveUndoState();
  isDrawing = true;
  lastDrawPoint = point;

  if (isShapeTool(activeTool)) {
    shapeStartPoint = point;
    shapeSnapshot = flagContext.getImageData(0, 0, flagCanvas.width, flagCanvas.height);
    return;
  }

  drawDot(lastDrawPoint);
}

function draw(event) {
  if (!isDrawing || !isCanvasEnabled()) {
    return;
  }

  event.preventDefault();
  const point = getCanvasPoint(event);

  if (activeTool === "move" && moveState) {
    drawMovedRegion(point);
    return;
  }

  if (isShapeTool(activeTool)) {
    flagContext.putImageData(shapeSnapshot, 0, 0);
    drawShape(activeTool, shapeStartPoint, point);
    return;
  }

  flagContext.save();
  flagContext.lineWidth = Number(brushSizeInput.value);
  flagContext.lineCap = "round";
  flagContext.lineJoin = "round";
  flagContext.strokeStyle = getDrawingColor();
  flagContext.beginPath();
  flagContext.moveTo(lastDrawPoint.x, lastDrawPoint.y);
  flagContext.lineTo(point.x, point.y);
  flagContext.stroke();
  flagContext.restore();
  lastDrawPoint = point;
}

function stopDrawing(event) {
  if (!isDrawing) {
    if ("pointerId" in event) {
      lastPointerInputAt = Date.now();
      pointerInputActive = false;
    }

    return;
  }

  if ("pointerId" in event) {
    lastPointerInputAt = Date.now();
    pointerInputActive = false;
  }

  event.preventDefault();

  if (isDrawing && activeTool === "move" && moveState) {
    drawMovedRegion(getCanvasPoint(event));
  }

  if (isDrawing && isShapeTool(activeTool) && shapeStartPoint) {
    const point = getCanvasPoint(event);
    flagContext.putImageData(shapeSnapshot, 0, 0);
    drawShape(activeTool, shapeStartPoint, point);
  }

  isDrawing = false;
  lastDrawPoint = null;
  shapeStartPoint = null;
  shapeSnapshot = null;
  moveState = null;

  if (
    "pointerId" in event &&
    flagCanvas.hasPointerCapture &&
    flagCanvas.hasPointerCapture(event.pointerId)
  ) {
    flagCanvas.releasePointerCapture(event.pointerId);
  }
}

function drawDot(point) {
  flagContext.save();
  flagContext.fillStyle = getDrawingColor();
  flagContext.beginPath();
  flagContext.arc(point.x, point.y, Number(brushSizeInput.value) / 2, 0, Math.PI * 2);
  flagContext.fill();
  flagContext.restore();
}

function drawLine(startPoint, endPoint) {
  flagContext.save();
  flagContext.lineWidth = Number(brushSizeInput.value);
  flagContext.lineCap = "round";
  flagContext.lineJoin = "round";
  flagContext.strokeStyle = getDrawingColor();
  flagContext.beginPath();
  flagContext.moveTo(startPoint.x, startPoint.y);
  flagContext.lineTo(endPoint.x, endPoint.y);
  flagContext.stroke();
  flagContext.restore();
}

function getDrawingColor() {
  return activeTool === "eraser" ? "#ffffff" : activeColor;
}

function isShapeTool(tool) {
  return tool === "ruler" || tool === "circle" || tool === "rectangle";
}

function drawShape(tool, startPoint, endPoint) {
  if (tool === "ruler") {
    drawLine(startPoint, endPoint);
    return;
  }

  if (tool === "circle") {
    drawEllipse(startPoint, endPoint);
    return;
  }

  drawRectangle(startPoint, endPoint);
}

function drawEllipse(startPoint, endPoint) {
  const centerX = startPoint.x;
  const centerY = startPoint.y;
  const radiusX = Math.max(Math.abs(endPoint.x - startPoint.x), 1);
  const radiusY = Math.max(Math.abs(endPoint.y - startPoint.y), 1);

  flagContext.save();
  flagContext.fillStyle = activeColor;
  flagContext.beginPath();
  flagContext.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
  flagContext.fill();
  flagContext.restore();
}

function drawRectangle(startPoint, endPoint) {
  const x = Math.round(Math.min(startPoint.x, endPoint.x));
  const y = Math.round(Math.min(startPoint.y, endPoint.y));
  const width = Math.round(Math.abs(endPoint.x - startPoint.x));
  const height = Math.round(Math.abs(endPoint.y - startPoint.y));

  flagContext.save();
  flagContext.fillStyle = activeColor;
  flagContext.fillRect(x, y, width, height);
  flagContext.restore();
}

function captureMovableRegion(point) {
  const image = flagContext.getImageData(0, 0, flagCanvas.width, flagCanvas.height);
  const pixels = image.data;
  const startX = Math.floor(point.x);
  const startY = Math.floor(point.y);
  const startIndex = (startY * flagCanvas.width + startX) * 4;

  if (isNearWhite(pixels, startIndex)) {
    return null;
  }

  const visited = new Uint8Array(flagCanvas.width * flagCanvas.height);
  const selectedMask = new Uint8Array(flagCanvas.width * flagCanvas.height);
  const selectedPixels = [];
  const stack = [[startX, startY]];
  let minX = startX;
  let minY = startY;
  let maxX = startX;
  let maxY = startY;

  while (stack.length > 0) {
    const [x, y] = stack.pop();

    if (x < 0 || y < 0 || x >= flagCanvas.width || y >= flagCanvas.height) {
      continue;
    }

    const pixelIndex = y * flagCanvas.width + x;
    const dataIndex = pixelIndex * 4;

    if (visited[pixelIndex]) {
      continue;
    }

    visited[pixelIndex] = 1;

    if (isNearWhite(pixels, dataIndex)) {
      continue;
    }

    selectedMask[pixelIndex] = 1;
    selectedPixels.push([x, y]);
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);

    stack.push([x + 1, y]);
    stack.push([x - 1, y]);
    stack.push([x, y + 1]);
    stack.push([x, y - 1]);
  }

  if (selectedPixels.length === 0) {
    return null;
  }

  const expandedBounds = expandMovableBounds(selectedMask, pixels, minX, minY, maxX, maxY);
  minX = expandedBounds.minX;
  minY = expandedBounds.minY;
  maxX = expandedBounds.maxX;
  maxY = expandedBounds.maxY;

  const regionWidth = maxX - minX + 1;
  const regionHeight = maxY - minY + 1;
  const regionCanvas = document.createElement("canvas");
  regionCanvas.width = regionWidth;
  regionCanvas.height = regionHeight;
  const regionContext = regionCanvas.getContext("2d");
  const regionImage = regionContext.createImageData(regionWidth, regionHeight);

  for (let y = minY; y <= maxY; y += 1) {
    for (let x = minX; x <= maxX; x += 1) {
      const pixelIndex = y * flagCanvas.width + x;

      if (!selectedMask[pixelIndex]) {
        continue;
      }

      const sourceIndex = pixelIndex * 4;
      const targetIndex = ((y - minY) * regionWidth + (x - minX)) * 4;
      regionImage.data[targetIndex] = pixels[sourceIndex];
      regionImage.data[targetIndex + 1] = pixels[sourceIndex + 1];
      regionImage.data[targetIndex + 2] = pixels[sourceIndex + 2];
      regionImage.data[targetIndex + 3] = pixels[sourceIndex + 3];
      pixels[sourceIndex] = 255;
      pixels[sourceIndex + 1] = 255;
      pixels[sourceIndex + 2] = 255;
      pixels[sourceIndex + 3] = 255;
    }
  }

  regionContext.putImageData(regionImage, 0, 0);

  return {
    baseImage: image,
    regionCanvas,
    offsetX: Math.round(point.x) - minX,
    offsetY: Math.round(point.y) - minY,
  };
}

function expandMovableBounds(selectedMask, pixels, minX, minY, maxX, maxY) {
  const expandedMask = selectedMask.slice();
  const minSearchX = Math.max(minX - 1, 0);
  const minSearchY = Math.max(minY - 1, 0);
  const maxSearchX = Math.min(maxX + 1, flagCanvas.width - 1);
  const maxSearchY = Math.min(maxY + 1, flagCanvas.height - 1);
  let expandedMinX = minX;
  let expandedMinY = minY;
  let expandedMaxX = maxX;
  let expandedMaxY = maxY;

  for (let y = minSearchY; y <= maxSearchY; y += 1) {
    for (let x = minSearchX; x <= maxSearchX; x += 1) {
      const pixelIndex = y * flagCanvas.width + x;

      if (expandedMask[pixelIndex]) {
        continue;
      }

      const dataIndex = pixelIndex * 4;

      if (isNearWhite(pixels, dataIndex)) {
        continue;
      }

      if (!touchesSelectedPixel(selectedMask, x, y)) {
        continue;
      }

      expandedMask[pixelIndex] = 1;
      selectedMask[pixelIndex] = 1;
      expandedMinX = Math.min(expandedMinX, x);
      expandedMinY = Math.min(expandedMinY, y);
      expandedMaxX = Math.max(expandedMaxX, x);
      expandedMaxY = Math.max(expandedMaxY, y);
    }
  }

  return {
    minX: expandedMinX,
    minY: expandedMinY,
    maxX: expandedMaxX,
    maxY: expandedMaxY,
  };
}

function touchesSelectedPixel(selectedMask, x, y) {
  for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
    for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
      if (offsetX === 0 && offsetY === 0) {
        continue;
      }

      const neighborX = x + offsetX;
      const neighborY = y + offsetY;

      if (
        neighborX < 0 ||
        neighborY < 0 ||
        neighborX >= flagCanvas.width ||
        neighborY >= flagCanvas.height
      ) {
        continue;
      }

      if (selectedMask[neighborY * flagCanvas.width + neighborX]) {
        return true;
      }
    }
  }

  return false;
}

function drawMovedRegion(point) {
  const x = Math.round(point.x) - moveState.offsetX;
  const y = Math.round(point.y) - moveState.offsetY;
  flagContext.putImageData(moveState.baseImage, 0, 0);
  flagContext.save();
  flagContext.imageSmoothingEnabled = false;
  flagContext.drawImage(moveState.regionCanvas, x, y);
  flagContext.restore();
}

function getCanvasPoint(event) {
  const rect = flagCanvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * flagCanvas.width,
    y: ((event.clientY - rect.top) / rect.height) * flagCanvas.height,
  };
}

function clearFlagCanvas() {
  flagContext.clearRect(0, 0, flagCanvas.width, flagCanvas.height);
  flagContext.fillStyle = "#ffffff";
  flagContext.fillRect(0, 0, flagCanvas.width, flagCanvas.height);
}

function setDrawingEnabled(enabled) {
  flagCanvas.dataset.enabled = String(enabled);
  updateCanvasCursor();
}

function isCanvasEnabled() {
  return flagCanvas.dataset.enabled === "true";
}

function updateCanvasCursor() {
  if (!isCanvasEnabled()) {
    flagCanvas.style.cursor = "not-allowed";
    return;
  }

  if (activeTool === "bucket") {
    flagCanvas.style.cursor = "cell";
    return;
  }

  flagCanvas.style.cursor = activeTool === "move" ? "move" : "crosshair";
}

function saveUndoState() {
  undoStack.push(flagContext.getImageData(0, 0, flagCanvas.width, flagCanvas.height));

  if (undoStack.length > maxUndoSteps) {
    undoStack.shift();
  }

  updateUndoButton();
}

function undoCanvas() {
  const previousState = undoStack.pop();

  if (!previousState) {
    return;
  }

  flagContext.putImageData(previousState, 0, 0);
  updateUndoButton();
}

function updateUndoButton() {
  undoButton.disabled = undoStack.length === 0;
}

function floodFill(point, color) {
  const image = flagContext.getImageData(0, 0, flagCanvas.width, flagCanvas.height);
  const pixels = image.data;
  const startX = Math.floor(point.x);
  const startY = Math.floor(point.y);
  const targetIndex = (startY * flagCanvas.width + startX) * 4;
  const targetColor = [
    pixels[targetIndex],
    pixels[targetIndex + 1],
    pixels[targetIndex + 2],
    pixels[targetIndex + 3],
  ];
  const fillColor = hexToRgba(color);

  if (colorsMatch(targetColor, fillColor, 0)) {
    return;
  }

  const stack = [[startX, startY]];
  const visited = new Uint8Array(flagCanvas.width * flagCanvas.height);
  const tolerance = 38;

  while (stack.length > 0) {
    const [x, y] = stack.pop();

    if (x < 0 || y < 0 || x >= flagCanvas.width || y >= flagCanvas.height) {
      continue;
    }

    const pixelIndex = y * flagCanvas.width + x;
    const dataIndex = pixelIndex * 4;

    if (visited[pixelIndex]) {
      continue;
    }

    visited[pixelIndex] = 1;

    const currentColor = [
      pixels[dataIndex],
      pixels[dataIndex + 1],
      pixels[dataIndex + 2],
      pixels[dataIndex + 3],
    ];

    if (!colorsMatch(currentColor, targetColor, tolerance)) {
      continue;
    }

    pixels[dataIndex] = fillColor[0];
    pixels[dataIndex + 1] = fillColor[1];
    pixels[dataIndex + 2] = fillColor[2];
    pixels[dataIndex + 3] = fillColor[3];

    stack.push([x + 1, y]);
    stack.push([x - 1, y]);
    stack.push([x, y + 1]);
    stack.push([x, y - 1]);
  }

  flagContext.putImageData(image, 0, 0);
}

function hexToRgba(hex) {
  const value = hex.replace("#", "");
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
    255,
  ];
}

function colorsMatch(firstColor, secondColor, tolerance) {
  return (
    Math.abs(firstColor[0] - secondColor[0]) <= tolerance &&
    Math.abs(firstColor[1] - secondColor[1]) <= tolerance &&
    Math.abs(firstColor[2] - secondColor[2]) <= tolerance &&
    Math.abs(firstColor[3] - secondColor[3]) <= tolerance
  );
}

async function scoreFlag() {
  if (!activeCountry) {
    return;
  }

  submitButton.disabled = true;
  resultPanel.textContent = "Jämför din flagga med referensen...";

  try {
    await drawReferenceFlag(activeCountry);
    const score = compareCanvases();
    totalScore += score;
    totalScoreElement.textContent = String(totalScore);

    nextRoundButton.disabled = false;
    startRoundButton.disabled = false;
    endGameButton.disabled = false;
    setIconButtonLabel(startRoundButton, "Flyg igen");
    setDrawingEnabled(false);

    resultPanel.innerHTML = `
      <strong>${score} poäng!</strong> ${getScoreMessage(score)}
      <canvas class="reference-preview" width="${referenceCanvas.width}" height="${referenceCanvas.height}" aria-label="Referensflagga"></canvas>
    `;

    const previewCanvas = resultPanel.querySelector(".reference-preview");
    previewCanvas.getContext("2d").drawImage(referenceCanvas, 0, 0);
  } catch {
    resultPanel.textContent =
      "Kunde inte kontrollera flaggan just nu. Referensflaggan laddade inte korrekt, försök igen.";
    submitButton.disabled = false;
  }
}

function drawReferenceFlag(country) {
  if (country.flagUrl) {
    return drawReferenceFlagImage(country);
  }

  country.drawFlag(referenceContext, referenceCanvas.width, referenceCanvas.height);
  return Promise.resolve();
}

async function drawReferenceFlagImage(country) {
  const objectUrl = await loadFlagAsObjectUrlForCountry(country);

  try {
    await drawImageUrlToReference(objectUrl);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function fetchFlagBlob(flagUrl, attempt = 0) {
  const maxAttempts = 4;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(flagUrl, {
      mode: "cors",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("Flag response failed");
    }

    return await response.blob();
  } catch (error) {
    if (attempt >= maxAttempts - 1) {
      throw error;
    }

    await new Promise((resolve) => setTimeout(resolve, 350 * 2 ** attempt));
    return fetchFlagBlob(flagUrl, attempt + 1);
  } finally {
    clearTimeout(timeoutId);
  }
}

async function loadFlagAsObjectUrlForCountry(country) {
  const { code, flagUrl } = country;

  if (code && flagBlobCache.has(code)) {
    return URL.createObjectURL(flagBlobCache.get(code));
  }

  const blob = await fetchFlagBlob(flagUrl);

  if (code) {
    flagBlobCache.set(code, blob);
  }

  return URL.createObjectURL(blob);
}

async function prefetchAllFlags() {
  const list = countries.filter((country) => country.code && country.flagUrl);
  const total = list.length;

  if (total === 0) {
    return;
  }

  let index = 0;
  let finished = 0;

  async function worker() {
    while (true) {
      const i = index++;

      if (i >= list.length) {
        break;
      }

      const country = list[i];

      if (!flagBlobCache.has(country.code)) {
        try {
          const blob = await fetchFlagBlob(country.flagUrl);
          flagBlobCache.set(country.code, blob);
        } catch {
          /* Poängjämförelse försöker hämta igen vid behov. */
        }
      }

      finished++;

      if (!roundStarted && (finished % 12 === 0 || finished === total)) {
        flightStatus.textContent = `${countries.length} länder laddade. Förbereder flaggor ${finished}/${total}...`;
      }
    }
  }

  await Promise.all(Array.from({ length: FLAG_PREFETCH_CONCURRENCY }, () => worker()));

  if (!roundStarted) {
    flightStatus.textContent = `${countries.length} länder laddade. Tryck på start för att lyfta.`;
  }
}

function drawImageUrlToReference(imageUrl) {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error("Flag image timed out"));
    }, 7000);
    const image = new Image();
    image.onload = () => {
      clearTimeout(timeoutId);
      referenceContext.clearRect(0, 0, referenceCanvas.width, referenceCanvas.height);
      referenceContext.fillStyle = "#ffffff";
      referenceContext.fillRect(0, 0, referenceCanvas.width, referenceCanvas.height);

      const imageRatio = image.naturalWidth / image.naturalHeight;
      const canvasRatio = referenceCanvas.width / referenceCanvas.height;
      let drawWidth = referenceCanvas.width;
      let drawHeight = referenceCanvas.height;

      if (imageRatio > canvasRatio) {
        drawHeight = referenceCanvas.width / imageRatio;
      } else {
        drawWidth = referenceCanvas.height * imageRatio;
      }

      const x = (referenceCanvas.width - drawWidth) / 2;
      const y = (referenceCanvas.height - drawHeight) / 2;
      referenceContext.drawImage(image, x, y, drawWidth, drawHeight);
      resolve();
    };
    image.onerror = () => {
      clearTimeout(timeoutId);
      reject(new Error("Flag image failed"));
    };
    image.src = imageUrl;
  });
}

function endGame() {
  gameEnded = true;
  setDrawingEnabled(false);
  submitButton.disabled = true;
  nextRoundButton.disabled = true;
  endGameButton.disabled = true;
  startRoundButton.disabled = false;
  setIconButtonLabel(startRoundButton, "Starta nytt spel");
  finalScoreText.textContent = `Din poäng: ${totalScore}`;
  scoreForm.hidden = false;
  resultPanel.innerHTML =
    "<strong>Spelet är avslutat.</strong> Skriv ditt namn i leaderboarden för att spara resultatet.";
  playerNameInput.focus();
}

function saveLeaderboardScore(event) {
  event.preventDefault();
  const name = playerNameInput.value.trim();

  if (!name) {
    return;
  }

  const leaderboard = getLeaderboard();
  leaderboard.push({
    name,
    score: totalScore,
    date: new Date().toISOString(),
  });
  leaderboard.sort((first, second) => second.score - first.score);
  localStorage.setItem(leaderboardStorageKey, JSON.stringify(leaderboard.slice(0, 10)));
  scoreForm.hidden = true;
  renderLeaderboard();
  resultPanel.innerHTML = `<strong>${name}</strong> sparades med <strong>${totalScore} poäng</strong>.`;
}

function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(leaderboardStorageKey)) ?? [];
  } catch {
    return [];
  }
}

function renderLeaderboard() {
  const leaderboard = getLeaderboard();

  if (leaderboard.length === 0) {
    leaderboardList.innerHTML = "<li>Inga resultat sparade ännu.</li>";
    return;
  }

  leaderboardList.innerHTML = leaderboard
    .map(
      (entry) => `
        <li>
          <div class="leaderboard-entry">
            <strong>${escapeHtml(entry.name)}</strong>
            <span>${entry.score} poäng</span>
          </div>
        </li>
      `,
    )
    .join("");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return replacements[character];
  });
}

function compareCanvases() {
  const sampleCanvas = document.createElement("canvas");
  sampleCanvas.width = referenceCanvas.width;
  sampleCanvas.height = referenceCanvas.height;
  const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });
  sampleContext.drawImage(flagCanvas, 0, 0, sampleCanvas.width, sampleCanvas.height);

  const strictScore = scoreCanvasSimilarity(sampleCanvas, referenceCanvas);
  const normalizedScore = scoreCanvasSimilarity(
    normalizeDrawnContent(sampleCanvas),
    normalizeDrawnContent(referenceCanvas),
  );

  return Math.round(Math.max(strictScore, normalizedScore * 0.96) * 100);
}

function scoreCanvasSimilarity(userCanvas, targetCanvas) {
  const userContext = userCanvas.getContext("2d", { willReadFrequently: true });
  const targetContext = targetCanvas.getContext("2d", { willReadFrequently: true });
  const userPixels = userContext.getImageData(0, 0, userCanvas.width, userCanvas.height).data;
  const referencePixels = targetContext.getImageData(
    0,
    0,
    targetCanvas.width,
    targetCanvas.height,
  ).data;
  let totalSimilarity = 0;
  let featureSimilarity = 0;
  let featurePixels = 0;

  for (let index = 0; index < userPixels.length; index += 4) {
    const colorDistance =
      Math.abs(userPixels[index] - referencePixels[index]) +
      Math.abs(userPixels[index + 1] - referencePixels[index + 1]) +
      Math.abs(userPixels[index + 2] - referencePixels[index + 2]);
    const similarity = Math.max(0, 1 - colorDistance / 765);

    totalSimilarity += similarity;

    if (!isNearWhite(referencePixels, index)) {
      featureSimilarity += similarity;
      featurePixels += 1;
    }
  }

  const pixelCount = userPixels.length / 4;
  const fullCanvasScore = totalSimilarity / pixelCount;
  const featureScore = featurePixels > 0 ? featureSimilarity / featurePixels : fullCanvasScore;

  return fullCanvasScore * 0.45 + featureScore * 0.55;
}

function normalizeDrawnContent(sourceCanvas) {
  const bounds = getContentBounds(sourceCanvas);

  if (!bounds) {
    return sourceCanvas;
  }

  const normalizedCanvas = document.createElement("canvas");
  normalizedCanvas.width = referenceCanvas.width;
  normalizedCanvas.height = referenceCanvas.height;
  const normalizedContext = normalizedCanvas.getContext("2d", { willReadFrequently: true });
  normalizedContext.fillStyle = "#ffffff";
  normalizedContext.fillRect(0, 0, normalizedCanvas.width, normalizedCanvas.height);
  normalizedContext.imageSmoothingEnabled = true;
  normalizedContext.imageSmoothingQuality = "high";
  normalizedContext.drawImage(
    sourceCanvas,
    bounds.x,
    bounds.y,
    bounds.width,
    bounds.height,
    0,
    0,
    normalizedCanvas.width,
    normalizedCanvas.height,
  );

  return normalizedCanvas;
}

function getContentBounds(canvas) {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  let minX = canvas.width;
  let minY = canvas.height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < canvas.height; y += 1) {
    for (let x = 0; x < canvas.width; x += 1) {
      const index = (y * canvas.width + x) * 4;

      if (isNearWhite(pixels, index)) {
        continue;
      }

      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }

  if (maxX === -1 || maxY === -1) {
    return null;
  }

  const padding = 2;
  minX = Math.max(0, minX - padding);
  minY = Math.max(0, minY - padding);
  maxX = Math.min(canvas.width - 1, maxX + padding);
  maxY = Math.min(canvas.height - 1, maxY + padding);

  return {
    x: minX,
    y: minY,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
  };
}

function isNearWhite(pixels, index) {
  return pixels[index] > 245 && pixels[index + 1] > 245 && pixels[index + 2] > 245;
}

function getScoreMessage(score) {
  if (score >= 86) {
    return "Fantastiskt, piloten känner igen flaggan direkt.";
  }

  if (score >= 68) {
    return "Snyggt! Formen eller färgerna är nära referensen.";
  }

  if (score >= 45) {
    return "Bra försök. Titta på referensen och testa en runda till.";
  }

  return "Det var en klurig flagga. Studera referensen och flyg vidare.";
}

function fill(ctx, color, x, y, width, height) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function roundRect(ctx, x, y, width, height, radius) {
  const safeRadius = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + safeRadius, y);
  ctx.lineTo(x + width - safeRadius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
  ctx.lineTo(x + width, y + height - safeRadius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - safeRadius, y + height);
  ctx.lineTo(x + safeRadius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - safeRadius);
  ctx.lineTo(x, y + safeRadius);
  ctx.quadraticCurveTo(x, y, x + safeRadius, y);
  ctx.closePath();
}

function drawSweden(ctx, width, height) {
  fill(ctx, "#006aa7", 0, 0, width, height);
  fill(ctx, "#fecc00", width * 0.3, 0, width * 0.12, height);
  fill(ctx, "#fecc00", 0, height * 0.42, width, height * 0.16);
}

function drawDenmark(ctx, width, height) {
  fill(ctx, "#c8102e", 0, 0, width, height);
  fill(ctx, "#ffffff", width * 0.29, 0, width * 0.1, height);
  fill(ctx, "#ffffff", 0, height * 0.43, width, height * 0.14);
}

function drawFinland(ctx, width, height) {
  fill(ctx, "#ffffff", 0, 0, width, height);
  fill(ctx, "#002f6c", width * 0.31, 0, width * 0.12, height);
  fill(ctx, "#002f6c", 0, height * 0.42, width, height * 0.16);
}

function drawJapan(ctx, width, height) {
  fill(ctx, "#ffffff", 0, 0, width, height);
  ctx.fillStyle = "#bc002d";
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, height * 0.3, 0, Math.PI * 2);
  ctx.fill();
}

function drawFrance(ctx, width, height) {
  fill(ctx, "#002654", 0, 0, width / 3, height);
  fill(ctx, "#ffffff", width / 3, 0, width / 3, height);
  fill(ctx, "#ed2939", (width / 3) * 2, 0, width / 3, height);
}

function drawItaly(ctx, width, height) {
  fill(ctx, "#009246", 0, 0, width / 3, height);
  fill(ctx, "#ffffff", width / 3, 0, width / 3, height);
  fill(ctx, "#ce2b37", (width / 3) * 2, 0, width / 3, height);
}

function drawGermany(ctx, width, height) {
  fill(ctx, "#000000", 0, 0, width, height / 3);
  fill(ctx, "#dd0000", 0, height / 3, width, height / 3);
  fill(ctx, "#ffce00", 0, (height / 3) * 2, width, height / 3);
}

function drawUkraine(ctx, width, height) {
  fill(ctx, "#0057b7", 0, 0, width, height / 2);
  fill(ctx, "#ffd700", 0, height / 2, width, height / 2);
}

function drawPoland(ctx, width, height) {
  fill(ctx, "#ffffff", 0, 0, width, height / 2);
  fill(ctx, "#dc143c", 0, height / 2, width, height / 2);
}

function drawBrazil(ctx, width, height) {
  fill(ctx, "#009b3a", 0, 0, width, height);
  ctx.fillStyle = "#ffdf00";
  ctx.beginPath();
  ctx.moveTo(width / 2, height * 0.12);
  ctx.lineTo(width * 0.9, height / 2);
  ctx.lineTo(width / 2, height * 0.88);
  ctx.lineTo(width * 0.1, height / 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#002776";
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, height * 0.23, 0, Math.PI * 2);
  ctx.fill();
}

function drawArgentina(ctx, width, height) {
  fill(ctx, "#75aadb", 0, 0, width, height / 3);
  fill(ctx, "#ffffff", 0, height / 3, width, height / 3);
  fill(ctx, "#75aadb", 0, (height / 3) * 2, width, height / 3);
  ctx.fillStyle = "#f6b40e";
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, height * 0.08, 0, Math.PI * 2);
  ctx.fill();
}

function drawCanada(ctx, width, height) {
  fill(ctx, "#d80621", 0, 0, width * 0.25, height);
  fill(ctx, "#ffffff", width * 0.25, 0, width * 0.5, height);
  fill(ctx, "#d80621", width * 0.75, 0, width * 0.25, height);
  ctx.fillStyle = "#d80621";
  ctx.beginPath();
  ctx.moveTo(width * 0.5, height * 0.18);
  ctx.lineTo(width * 0.56, height * 0.42);
  ctx.lineTo(width * 0.68, height * 0.36);
  ctx.lineTo(width * 0.59, height * 0.52);
  ctx.lineTo(width * 0.66, height * 0.6);
  ctx.lineTo(width * 0.54, height * 0.6);
  ctx.lineTo(width * 0.54, height * 0.76);
  ctx.lineTo(width * 0.46, height * 0.76);
  ctx.lineTo(width * 0.46, height * 0.6);
  ctx.lineTo(width * 0.34, height * 0.6);
  ctx.lineTo(width * 0.41, height * 0.52);
  ctx.lineTo(width * 0.32, height * 0.36);
  ctx.lineTo(width * 0.44, height * 0.42);
  ctx.closePath();
  ctx.fill();
}

function easeInOutCubic(value) {
  return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

setupGame();

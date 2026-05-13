const MINING_HELPER_API = "/api/mining-helper";
const HEALTH_API = "/api/health";
const LOCAL_API_ORIGINS = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:3001",
  "http://127.0.0.1:3001",
  "http://localhost:3002",
  "http://127.0.0.1:3002",
];

const form = document.querySelector("#lookup-form");
const menuButton = document.querySelector("#menu-button");
const devToggle = document.querySelector("#dev-toggle");
const devIndicator = document.querySelector("#dev-indicator");
const sampleButton = document.querySelector("#sample-button");
const monkePantsTestButton = document.querySelector("#monkepants-test");
const statusText = document.querySelector("#connection-status");
const statusDot = document.querySelector(".status-dot");
const statusBanner = document.querySelector("#status-banner");
const statusTitle = document.querySelector("#status-title");
const statusMessage = document.querySelector("#status-message");
const usernameInput = document.querySelector("#username");
const profileSwitcher = document.querySelector("#profile-switcher");
const profileSwitcherLabel = document.querySelector("#profile-switcher-label");
const calculatorForm = document.querySelector("#calculator-form");
const debugPanel = document.querySelector("#debug-panel");
const debugSummary = document.querySelector("#debug-summary");
const debugLog = document.querySelector("#debug-log");
const rawResponse = document.querySelector("#raw-response");
const debugClear = document.querySelector("#debug-clear");
const devApiKeyInput = document.querySelector("#dev-api-key");
const devKeyStatus = document.querySelector("#dev-key-status");
const saveDevKeyButton = document.querySelector("#save-dev-key");
const clearDevKeyButton = document.querySelector("#clear-dev-key");
const toggleDevKeyButton = document.querySelector("#toggle-dev-key");
const devRunCurrentButton = document.querySelector("#dev-run-current");
const devRunMonkeButton = document.querySelector("#dev-run-monke");
const devRunMissingButton = document.querySelector("#dev-run-missing");
const devLoadSampleButton = document.querySelector("#dev-load-sample");
const devEnvCheckButton = document.querySelector("#dev-env-check");
const devPingBackendButton = document.querySelector("#dev-ping-backend");
const devCopyRawButton = document.querySelector("#dev-copy-raw");
const devCopyLogButton = document.querySelector("#dev-copy-log");
const devResetUiButton = document.querySelector("#dev-reset-ui");

const PROFIT_METHODS = {
  jade: { label: "Jade gemstones", type: "gemstone", roughId: "ROUGH_JADE_GEM", flawedId: "FLAWED_JADE_GEM", flawlessId: "FLAWLESS_JADE_GEM", strength: 3000, baseDrops: 4, routeCap: 250, uptime: 82 },
  ruby: { label: "Ruby gemstones", type: "gemstone", roughId: "ROUGH_RUBY_GEM", flawedId: "FLAWED_RUBY_GEM", flawlessId: "FLAWLESS_RUBY_GEM", strength: 2300, baseDrops: 4, routeCap: 280, uptime: 84 },
  sapphire: { label: "Sapphire gemstones", type: "gemstone", roughId: "ROUGH_SAPPHIRE_GEM", flawedId: "FLAWED_SAPPHIRE_GEM", flawlessId: "FLAWLESS_SAPPHIRE_GEM", strength: 3000, baseDrops: 4, routeCap: 240, uptime: 78 },
  amber: { label: "Amber gemstones", type: "gemstone", roughId: "ROUGH_AMBER_GEM", flawedId: "FLAWED_AMBER_GEM", flawlessId: "FLAWLESS_AMBER_GEM", strength: 3000, baseDrops: 4, routeCap: 240, uptime: 78 },
  topaz: { label: "Topaz gemstones", type: "gemstone", roughId: "ROUGH_TOPAZ_GEM", flawedId: "FLAWED_TOPAZ_GEM", flawlessId: "FLAWLESS_TOPAZ_GEM", strength: 3800, baseDrops: 4, routeCap: 210, uptime: 72 },
  jasper: { label: "Jasper gemstones", type: "gemstone", roughId: "ROUGH_JASPER_GEM", flawedId: "FLAWED_JASPER_GEM", flawlessId: "FLAWLESS_JASPER_GEM", strength: 4800, baseDrops: 4, routeCap: 190, uptime: 70 },
  hardstone: { label: "Hard Stone", type: "resource", productId: "ENCHANTED_HARD_STONE", strength: 50, baseDrops: 1, unitsPerProduct: 576, routeCap: 900, uptime: 90 },
  mithril: { label: "Mithril", type: "resource", productId: "ENCHANTED_MITHRIL", strength: 800, baseDrops: 2, unitsPerProduct: 160, routeCap: 420, uptime: 82 },
  glacite: { label: "Glacite", type: "resource", productId: "ENCHANTED_GLACITE", strength: 6000, baseDrops: 1, unitsPerProduct: 160, routeCap: 150, uptime: 72 },
  tungsten: { label: "Tungsten", type: "resource", productId: "ENCHANTED_TUNGSTEN", strength: 5600, baseDrops: 2, unitsPerProduct: 160, routeCap: 160, uptime: 72 },
  umber: { label: "Umber", type: "resource", productId: "ENCHANTED_UMBER", strength: 5600, baseDrops: 2, unitsPerProduct: 160, routeCap: 160, uptime: 72 },
};

const sampleAnalysis = {
  success: true,
  player: { username: "SampleMiner", uuid: "sample-player" },
  profiles: [
    { id: "ruby", name: "Ruby", selected: true },
    { id: "jade", name: "Jade", selected: false },
  ],
  selectedProfile: { id: "ruby", name: "Ruby" },
  apiStats: {
    miningXp: 18542000,
    miningLevel: 38,
    hotmXp: 76250,
    hotmLevel: 5,
    powders: {
      mithril: { current: 482300, total: 745000, spent: 262700, available: true },
      gemstone: { current: 192000, total: 418000, spent: 226000, available: true },
      glacite: { current: 34000, total: 54000, spent: 20000, available: true },
    },
    commissions: { total: 742, dwarvenMines: 461, crystalHollows: 281, glaciteTunnels: 0 },
    nucleusRuns: 18,
    collections: [
      { key: "HARD_STONE", label: "Hard Stone", amount: 1475000 },
      { key: "GEMSTONE_COLLECTION", label: "Gemstone", amount: 223000 },
      { key: "MITHRIL_ORE", label: "Mithril", amount: 864000 },
      { key: "GOLD_INGOT", label: "Gold", amount: 392000 },
      { key: "REDSTONE", label: "Redstone", amount: 1180000 },
      { key: "DIAMOND", label: "Diamond", amount: 920000 },
      { key: "COAL", label: "Coal", amount: 318000 },
    ],
  },
  setup: {
    tool: { name: "Auspicious Gemstone Gauntlet", reforge: "Auspicious", source: "Inventory", gemstones: [] },
    armor: [
      { name: "Jaded Divan Helmet", reforge: "Jaded", source: "Armor" },
      { name: "Jaded Divan Chestplate", reforge: "Jaded", source: "Armor" },
      { name: "Jaded Divan Leggings", reforge: "Jaded", source: "Armor" },
      { name: "Jaded Divan Boots", reforge: "Jaded", source: "Armor" },
    ],
    equipment: [
      { name: "Titanium Belt", source: "Equipment" },
      { name: "Mithril Cloak", source: "Equipment" },
      { name: "Glowstone Gauntlet", source: "Equipment" },
    ],
    pet: { name: "Bal", tier: "LEGENDARY", level: 91, petItem: "Quick Claw" },
    petItem: "Quick Claw",
    gemstones: {
      total: 14,
      perfect: 8,
      flawless: 4,
      fine: 2,
      topaz: 4,
      byType: { Jade: 4, Amber: 4, Topaz: 4, Ruby: 2 },
    },
    reforges: { Jaded: 4, Auspicious: 1 },
    enchants: { Pristine: 1, Efficiency: 1, Compact: 1 },
    drillParts: {},
    divanSlots: { Jade: 4, Amber: 4, Topaz: 4 },
    warnings: ["Full mining equipment was not detected or API inventory data is incomplete."],
    detectedItems: [],
    decodedItemCount: 12,
  },
  estimates: {
    miningFortune: 834,
    gemstoneFortune: 432,
    miningSpeed: 6120,
    pristine: 10.4,
    miningSpread: 0,
    setupScore: 72,
    missing: ["Full mining equipment was not detected or API inventory data is incomplete."],
    coinsPerHour: 13150000,
    disclaimer: "Sample values are estimated and intentionally conservative.",
  },
  bazaar: {
    products: [
      { id: "FLAWLESS_JADE_GEM", label: "Flawless Jade", buyPrice: 270000, sellPrice: 250000, volume: 92500 },
      { id: "ENCHANTED_HARD_STONE", label: "Enchanted Hard Stone", buyPrice: 1450, sellPrice: 1280, volume: 801200 },
      { id: "ENCHANTED_MITHRIL", label: "Enchanted Mithril", buyPrice: 1610, sellPrice: 1490, volume: 408900 },
      { id: "PERFECT_TOPAZ_GEM", label: "Perfect Topaz", buyPrice: 14500000, sellPrice: 13300000, volume: 340 },
    ],
  },
  notes: [
    "Sample profile uses realistic placeholders.",
    "Estimated values are separate from API values.",
  ],
};

let sessionRunning = false;
let sessionStartedAt = 0;
let savedElapsedMs = 0;
let sessionTimer = null;
let devMode = false;
let currentUsername = "";
let currentProfile = "";
let devApiKey = readSessionValue("minepulse-dev-api-key") || "";
let currentBazaarProducts = [];
let apiOriginOverride = readSessionValue("minepulse-api-origin") || "";

devApiKeyInput.value = devApiKey;
updateDevKeyStatus();

menuButton.addEventListener("click", () => {
  document.body.classList.toggle("sidebar-collapsed");
});

devToggle.addEventListener("click", () => {
  setDevMode(!devMode);
  addDebug(devMode ? "Developer mode enabled" : "Developer mode disabled", "info");
});

function setDevMode(enabled) {
  devMode = enabled;
  devToggle.setAttribute("aria-pressed", String(devMode));
  devToggle.textContent = devMode ? "Dev On" : "Dev";
  devToggle.classList.toggle("active", devMode);
  document.body.classList.toggle("dev-mode", devMode);
  debugPanel.hidden = !devMode;
  devIndicator.hidden = !devMode;
  if (devMode) window.setTimeout(() => devApiKeyInput.focus(), 50);
}

debugClear.addEventListener("click", () => {
  debugLog.replaceChildren();
  rawResponse.textContent = "No response yet.";
  setDebugSummary("Cleared debug log");
});

saveDevKeyButton.addEventListener("click", () => {
  devApiKey = devApiKeyInput.value.trim();
  if (devApiKey) {
    writeSessionValue("minepulse-dev-api-key", devApiKey);
    addDebug("Temporary dev API key saved for this browser session", "success");
    setStatus("Dev API key override enabled", false);
  } else {
    removeSessionValue("minepulse-dev-api-key");
    addDebug("Dev API key override is empty", "warn");
  }
  updateDevKeyStatus();
});

clearDevKeyButton.addEventListener("click", () => {
  devApiKey = "";
  devApiKeyInput.value = "";
  removeSessionValue("minepulse-dev-api-key");
  updateDevKeyStatus();
  addDebug("Temporary dev API key cleared", "info");
  setStatus("Dev API key override cleared", false);
});

toggleDevKeyButton.addEventListener("click", () => {
  const showing = devApiKeyInput.type === "text";
  devApiKeyInput.type = showing ? "password" : "text";
  toggleDevKeyButton.textContent = showing ? "Show" : "Hide";
  addDebug(`${showing ? "Hid" : "Showed"} temporary API key field`, "info");
});

devRunCurrentButton.addEventListener("click", () => {
  const username = usernameInput.value.trim() || currentUsername;
  if (!username) {
    addDebug("Run Current needs a username in the search box", "warn");
    setStatus("Add a username first", true);
    return;
  }
  currentUsername = username;
  runLookup(username, currentProfile);
});

devRunMonkeButton.addEventListener("click", () => {
  usernameInput.value = "MonkePants";
  currentUsername = "MonkePants";
  currentProfile = "Orange";
  addDebug("Running MonkePants / Orange dev lookup", "info");
  runLookup(currentUsername, currentProfile);
});

devRunMissingButton.addEventListener("click", () => {
  usernameInput.value = "ThisUserShouldNotExist12345";
  currentUsername = usernameInput.value;
  currentProfile = "";
  addDebug("Running missing-user failure test", "info");
  runLookup(currentUsername);
});

devLoadSampleButton.addEventListener("click", () => sampleButton.click());
devEnvCheckButton.addEventListener("click", checkEnvironment);
devPingBackendButton.addEventListener("click", pingBackend);
devCopyRawButton.addEventListener("click", () => copyText(rawResponse.textContent || "", "Raw response copied"));
devCopyLogButton.addEventListener("click", () => {
  const text = [...debugLog.querySelectorAll("li")]
    .reverse()
    .map((item) => item.textContent.trim())
    .join("\n");
  copyText(text, "Debug log copied");
});
devResetUiButton.addEventListener("click", resetUi);

monkePantsTestButton.addEventListener("click", () => {
  usernameInput.value = "MonkePants";
  if (!devMode) devToggle.click();
  currentUsername = "MonkePants";
  currentProfile = "Orange";
  addDebug("Running test lookup: MonkePants / Orange", "info");
  runLookup(currentUsername, currentProfile);
});

profileSwitcher.addEventListener("change", () => {
  currentProfile = profileSwitcher.value;
  if (!currentUsername || !currentProfile) return;
  addDebug(`Switching profile to ${profileSwitcher.selectedOptions[0]?.textContent || currentProfile}`, "info");
  runLookup(currentUsername, currentProfile);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();

  if (!username) {
    setStatus("Add a username first", true);
    addDebug("Lookup stopped: username is empty", "error");
    return;
  }

  currentUsername = username;
  currentProfile = "";
  runLookup(username);
});

async function runLookup(username, profileTarget = "") {
  try {
    setLoading(true);
    const startedAt = performance.now();
    const requestUrl = await buildLookupUrl(username, profileTarget);
    setStatus("Analyzing player...");
    addDebug(`Starting lookup for ${username}${profileTarget ? ` on profile ${profileTarget}` : ""}`, "info");
    addDebug(`GET ${requestUrl}`, "request");
    if (devApiKey) addDebug("Using temporary Dev Mode API key override", "warn");
    const response = await fetch(requestUrl, {
      headers: devApiKey ? { "X-Dev-Hypixel-Key": devApiKey } : {},
    });
    const data = await response.json().catch(() => ({}));
    const elapsed = Math.round(performance.now() - startedAt);
    rawResponse.textContent = safeStringify(data);
    addDebug(`Response ${response.status} in ${elapsed}ms`, response.ok ? "success" : "error");

    if (!response.ok || data.success === false) {
      throw new Error(data.cause || "MinePulse request failed");
    }

    renderDashboard(data);
    renderDebugResponse(data);
    setStatus(`Loaded ${data.player.username}'s selected profile`, false, "Lookup complete");
  } catch (error) {
    const message = normalizeLookupError(error);
    setStatus(message, true);
    addDebug(message, "error");
  } finally {
    setLoading(false);
  }
}

sampleButton.addEventListener("click", () => {
  renderDashboard(sampleAnalysis);
  rawResponse.textContent = safeStringify(sampleAnalysis);
  renderDebugResponse(sampleAnalysis);
  addDebug("Loaded sample analysis", "success");
  setStatus("Sample mining analysis loaded");
  window.location.hash = "api-values";
});

calculatorForm.addEventListener("input", renderManualCalculator);
document.querySelector("#calc-method").addEventListener("change", () => {
  applyMethodDefaults();
  renderManualCalculator();
});

document.querySelector("#session-start").addEventListener("click", () => {
  if (sessionRunning) return;
  sessionRunning = true;
  sessionStartedAt = Date.now();
  sessionTimer = window.setInterval(renderSession, 1000);
  renderSession();
});

document.querySelector("#session-pause").addEventListener("click", () => {
  if (!sessionRunning) return;
  savedElapsedMs += Date.now() - sessionStartedAt;
  sessionRunning = false;
  window.clearInterval(sessionTimer);
  renderSession();
});

document.querySelector("#session-reset").addEventListener("click", () => {
  sessionRunning = false;
  sessionStartedAt = 0;
  savedElapsedMs = 0;
  window.clearInterval(sessionTimer);
  renderSession();
});

document.querySelector("#session-rate").addEventListener("input", renderSession);

renderManualCalculator();
renderSession();

function renderDashboard(data) {
  if (!data || typeof data !== 'object') {
    setStatus("Invalid response data", true);
    return;
  }

  document.body.classList.add("has-results");
  renderProfile(data);
  
  if (data.apiStats) renderApiStats(data.apiStats);
  if (data.setup) renderSetup(data.setup);
  if (data.estimates) renderEstimates(data.estimates);
  if (data.apiStats?.collections) renderCollections(data.apiStats.collections);
  if (data.bazaar?.products) renderBazaar(data.bazaar.products);
  if (data.notes || data.estimates?.disclaimer) {
    renderNotes(data.notes || [], data.estimates?.disclaimer);
  }
}

async function pingBackend() {
  try {
    const healthUrl = await buildApiUrl(HEALTH_API);
    addDebug(`Pinging ${healthUrl}`, "request");
    const response = await fetch(healthUrl);
    const data = await response.json().catch(() => ({}));
    rawResponse.textContent = safeStringify(data);
    addDebug(`Backend ping ${response.status}: ${data.success ? "ok" : "failed"}`, response.ok ? "success" : "error");
    setStatus(response.ok ? "Backend API is reachable" : "Backend API returned an error", !response.ok);
  } catch (error) {
    const message = normalizeLookupError(error);
    addDebug(`Backend ping failed: ${message}`, "error");
    setStatus(message, true);
  }
}

function checkEnvironment() {
  const protocol = window.location.protocol;
  const host = window.location.host || "local file";
  const isFile = protocol === "file:";
  const isKnownApiHost = /localhost:30\d\d|127\.0\.0\.1:30\d\d|vercel\.app/i.test(host);
  const isStatic = !isFile && !isKnownApiHost;
  const apiPath = apiOriginOverride ? `${apiOriginOverride}${MINING_HELPER_API}` : `${window.location.origin || "file://"}${MINING_HELPER_API}`;

  addDebug(`Page protocol: ${protocol}`, isFile ? "warn" : "info");
  addDebug(`Page host: ${host}`, "info");
  addDebug(`Expected backend route: ${apiPath}`, "request");
  addDebug(`Active API origin: ${apiOriginOverride || "same origin until fallback is needed"}`, "info");

  if (isFile) {
    const message = "You opened index.html directly. MinePulse will try the local dev API on localhost:3000-3002, but the normal fix is opening http://localhost:3000 after `npm run dev`.";
    addDebug(message, "warn");
    setStatus("File preview detected; using local API fallback if it is running.", false);
    return;
  }

  if (isStatic) {
    const message = "This looks like a static preview. MinePulse will try localhost:3000-3002 for the API while you develop.";
    addDebug(message, "warn");
    setStatus("Static preview detected; using local API fallback if it is running.", false);
    return;
  }

  addDebug("Environment looks API-capable. Use Ping Backend to verify /api/health.", "success");
  setStatus("Environment looks API-capable. Ping the backend to confirm.", false);
}

function resetUi() {
  document.body.classList.remove("has-results");
  window.location.hash = "";
  usernameInput.value = "";
  currentUsername = "";
  currentProfile = "";
  rawResponse.textContent = "No response yet.";
  setStatus("Ready for lookup", false);
  addDebug("UI reset to landing state", "info");
}

async function buildLookupUrl(username, profileTarget) {
  const params = new URLSearchParams({ username });
  if (profileTarget) params.set("profile", profileTarget);
  const baseUrl = await buildApiUrl(MINING_HELPER_API);
  return `${baseUrl}?${params.toString()}`;
}

async function buildApiUrl(path) {
  const origin = await resolveApiOrigin();
  return `${origin}${path}`;
}

async function resolveApiOrigin() {
  if (apiOriginOverride) {
    if (await canReachApi(apiOriginOverride)) return apiOriginOverride;
    addDebug(`Saved API origin is not reachable: ${apiOriginOverride}`, "warn");
    apiOriginOverride = "";
    removeSessionValue("minepulse-api-origin");
  }

  const currentOrigin = window.location.origin && window.location.origin !== "null" ? window.location.origin : "";
  const candidates = [
    currentOrigin,
    ...LOCAL_API_ORIGINS,
  ].filter(Boolean);

  for (const origin of [...new Set(candidates)]) {
    if (await canReachApi(origin)) {
      apiOriginOverride = origin;
      writeSessionValue("minepulse-api-origin", apiOriginOverride);
      if (origin !== currentOrigin) addDebug(`Using local MinePulse API at ${origin}`, "success");
      return apiOriginOverride;
    }
  }

  return currentOrigin || LOCAL_API_ORIGINS[0];
}

async function canReachApi(origin) {
  try {
    const response = await fetch(`${origin}${HEALTH_API}`, { cache: "no-store" });
    const data = await response.json().catch(() => ({}));
    return response.ok && data?.service === "MinePulse API";
  } catch {
    return false;
  }
}

function renderProfile(data) {
  setText("#profile-name", data.selectedProfile?.name || "Selected profile");
  setText("#player-name", data.player?.username || "Unknown player");
  setText("#profile-count", `${data.profiles?.length || 0} profile${data.profiles?.length === 1 ? "" : "s"}`);
  renderProfileSwitcher(data);
}

function renderProfileSwitcher(data) {
  const profiles = data.profiles || [];
  const selectedId = data.selectedProfile?.id || data.selectedProfile?.name || "";
  profileSwitcher.replaceChildren(
    ...profiles.map((profile) => {
      const option = document.createElement("option");
      option.value = profile.id || profile.name;
      option.textContent = `${profile.name}${profile.selected ? " (selected)" : ""}`;
      option.selected = option.value === selectedId || profile.name === data.selectedProfile?.name;
      return option;
    }),
  );
  profileSwitcherLabel.hidden = profiles.length <= 1;
  currentProfile = selectedId;
}

function renderDebugResponse(data) {
  const selectedProfile = data.selectedProfile?.name || "Unknown";
  const selectionReason = data.selectedProfile?.selectionReason || "No selection reason returned";
  const profileNames = data.debug?.profileNames?.join(", ") || data.profiles?.map((profile) => profile.name).join(", ") || "None";
  const containers = data.debug?.containerAvailability
    ? Object.entries(data.debug.containerAvailability)
        .map(([key, value]) => `${key}: ${value ? "yes" : "no"}`)
        .join(", ")
    : "No container debug data";

  setDebugSummary(`Loaded ${data.player?.username || "player"} / ${selectedProfile}`);
  addDebug(`Profiles found: ${profileNames}`, "info");
  addDebug(`Selected profile: ${selectedProfile} (${selectionReason})`, "success");
  addDebug(`API key source: ${data.debug?.usingDevApiKey ? "Dev Mode override" : "server environment"}`, "info");
  addDebug(`NBT decoder available: ${data.debug?.nbtAvailable ? "yes" : "no"}`, data.debug?.nbtAvailable ? "success" : "warn");
  addDebug(`Decoded item count: ${formatNumber(data.setup?.decodedItemCount || data.debug?.decodedItemCount || 0)}`, "info");
  addDebug(`Inventory containers: ${containers}`, "info");
  if (data.notes?.length) addDebug(`Notes: ${data.notes.join(" | ")}`, "warn");
}

function renderApiStats(stats) {
  if (!stats) return;
  
  setText("#mining-level", `${stats.miningLevel || 0} / 60`);
  setText("#mining-xp", `${formatNumber(stats.miningXp || 0)} XP`);
  setText("#hotm-level", stats.hotmLevel === null ? "Unavailable" : `${stats.hotmLevel || 0} / 10`);
  setText("#hotm-xp", stats.hotmXp === null ? "API data missing" : `${formatNumber(stats.hotmXp || 0)} XP`);
  
  renderPowder("mithril", stats.powders?.mithril);
  renderPowder("gemstone", stats.powders?.gemstone);
  renderPowder("glacite", stats.powders?.glacite);
  
  const commissionsAvailable = stats.commissions?.available !== false;
  setText("#commissions-total", commissionsAvailable ? formatCompactNumber(stats.commissions?.total || 0) : "Unavailable");
  setText(
    "#commission-breakdown",
    commissionsAvailable
      ? `${formatCompactNumber(stats.commissions?.dwarvenMines || 0)} Dwarven / ${formatCompactNumber(stats.commissions?.crystalHollows || 0)} Hollows`
      : "API data missing",
  );
  setText("#nucleus-runs", stats.nucleusRuns === null ? "Unavailable" : formatCompactNumber(stats.nucleusRuns || 0));
}

function renderPowder(type, powder) {
  setText(`#${type}-powder`, powder?.available ? formatCompactNumber(powder.current) : "Unavailable");
  setText(`#${type}-spent`, powder?.available ? `${formatCompactNumber(powder.spent)} spent` : "API data missing");
}

function renderSetup(setup) {
  if (!setup) return;
  
  setText("#setup-tool", setup.tool?.name || "Not detected");
  setText("#setup-pet", setup.pet ? `${setup.pet.tier || ""} ${setup.pet.name || ""}`.trim() : "Not detected");
  setText("#setup-pet-item", setup.petItem || setup.pet?.petItem || "Not detected");
  setText("#decoded-items", formatNumber(setup.decodedItemCount || 0));

  renderChips("#armor-list", setup.armor?.map((item) => item?.name).filter(Boolean) || [], "armor");
  renderChips("#equipment-list", setup.equipment?.map((item) => item?.name).filter(Boolean) || [], "equipment");

  const details = [
    ["Gemstones", gemstoneSummary(setup.gemstones)],
    ["Reforges", objectSummary(setup.reforges), true],
    ["Enchants", objectSummary(setup.enchants), true],
    ["Drill Parts", objectSummary(setup.drillParts)],
    ["Divan Slots", objectSummary(setup.divanSlots)],
  ];
  renderKeyValues("#gear-details", details);
  renderWarnings("#upgrade-warnings", setup.warnings || []);
}

function renderEstimates(estimates) {
  setText("#est-mining-fortune", formatCompactNumber(estimates.miningFortune));
  setText("#est-gem-fortune", formatCompactNumber(estimates.gemstoneFortune));
  setText("#est-speed", formatCompactNumber(estimates.miningSpeed));
  setText("#est-pristine", formatDecimal(estimates.pristine));
  setText("#est-spread", formatCompactNumber(estimates.miningSpread));
  setText("#setup-score", `${formatCompactNumber(estimates.setupScore)} / 100`);
  setText("#coins-hour", formatCoins(estimates.coinsPerHour));
  const confidence = estimates.confidence ? `${titleCase(estimates.confidence)} confidence. ` : "";
  setText("#estimate-note", `${confidence}${estimates.disclaimer || "Estimated values are calculated by MinePulse."}`);

  setInputValue("#calc-fortune", estimates.miningFortune);
  setInputValue("#calc-gem-fortune", estimates.gemstoneFortune);
  setInputValue("#calc-speed", estimates.miningSpeed);
  setInputValue("#calc-pristine", estimates.pristine);
  setInputValue("#session-rate", estimates.coinsPerHour);
  renderManualCalculator();
  renderSession();
}

function renderCollections(collections) {
  const total = collections.reduce((sum, collection) => sum + collection.amount, 0);
  const max = Math.max(...collections.map((collection) => collection.amount), 1);
  setText("#collection-total", formatCompactNumber(total));
  const container = document.querySelector("#collection-list");
  container.replaceChildren(
    ...(collections.length ? collections : [{ label: "No mining collection data", amount: 0 }]).map((collection) =>
      createProgressRow(collection.label, collection.amount, max),
    ),
  );
}

function renderBazaar(products) {
  currentBazaarProducts = products || [];
  const container = document.querySelector("#bazaar-list");
  container.replaceChildren(
    ...(products.length ? products : [{ label: "No Bazaar data loaded", buyPrice: 0, sellPrice: 0, volume: 0 }]).map(
      (product) => {
        const row = document.createElement("div");
        row.className = "price-row";
        row.append(
          createText("strong", product.label),
          createText("span", `Buy ${formatCoins(product.buyPrice)}`),
          createText("span", `Sell ${formatCoins(product.sellPrice)}`),
          createText("span", `${formatNumber(product.volume)} volume`),
        );
        return row;
      },
    ),
  );

  const jade = products.find((product) => product.id === "FLAWLESS_JADE_GEM");
  if (jade?.sellPrice) setInputValue("#calc-price", jade.sellPrice);
  applyMethodDefaults(false);
  renderManualCalculator();
}

function renderNotes(notes, disclaimer) {
  renderWarnings("#notes-list", [...notes, disclaimer].filter(Boolean));
}

function renderManualCalculator() {
  const methodKey = document.querySelector("#calc-method").value || "jade";
  const method = PROFIT_METHODS[methodKey] || PROFIT_METHODS.jade;
  const fortune = Math.max(0, readNumber("#calc-fortune") || 0);
  const gemstoneFortune = Math.max(0, readNumber("#calc-gem-fortune") || 0);
  const speed = Math.max(1, readNumber("#calc-speed") || 1);
  const pristine = Math.max(0, readNumber("#calc-pristine") || 0);
  const spread = Math.max(0, readNumber("#calc-spread") || 0);
  const routeCap = Math.max(1, readNumber("#calc-blocks") || method.routeCap);
  const uptime = clamp(readNumber("#calc-uptime") || method.uptime, 1, 100) / 100;
  const fallbackPrice = Math.max(0, readNumber("#calc-price") || 0);
  const blocksPerMinute = estimateBlocksPerMinute(speed, method.strength, routeCap) * uptime;
  let coinsPerHour = 0;
  let note = "";

  if (method.type === "gemstone") {
    const roughPrice = productSellPrice(method.roughId) || productSellPrice(method.flawedId) / 80 || productSellPrice(method.flawlessId) / 6400 || fallbackPrice / 6400;
    const flawedPrice = productSellPrice(method.flawedId) || productSellPrice(method.flawlessId) / 80 || fallbackPrice / 80 || roughPrice * 80;
    const fortuneMultiplier = 1 + (fortune + gemstoneFortune) / 100;
    const spreadMultiplier = 1 + spread / 100;
    const pristineChance = clamp(pristine / 100, 0, 1);
    const roughPerBlock = method.baseDrops * (1 - pristineChance) * fortuneMultiplier * spreadMultiplier;
    const flawedPerBlock = method.baseDrops * pristineChance * fortuneMultiplier * spreadMultiplier;
    coinsPerHour = blocksPerMinute * 60 * (roughPerBlock * roughPrice + flawedPerBlock * flawedPrice);
    note = `${method.label}: ${formatDecimal(blocksPerMinute)} blocks/min, ${formatDecimal(roughPerBlock)} rough + ${formatDecimal(flawedPerBlock)} flawed per block before compacting.`;
  } else {
    const productPrice = productSellPrice(method.productId) || fallbackPrice;
    const fortuneMultiplier = 1 + fortune / 100;
    const spreadMultiplier = 1 + spread / 100;
    const productsPerBlock = (method.baseDrops * fortuneMultiplier * spreadMultiplier) / method.unitsPerProduct;
    coinsPerHour = blocksPerMinute * 60 * productsPerBlock * productPrice;
    note = `${method.label}: ${formatDecimal(blocksPerMinute)} blocks/min, ${formatDecimal(productsPerBlock)} enchanted items per block equivalent.`;
  }

  setText("#manual-output", formatCoins(coinsPerHour));
  setText("#manual-note", note);
}

function renderSession() {
  const elapsedMs = savedElapsedMs + (sessionRunning ? Date.now() - sessionStartedAt : 0);
  const rate = Math.max(0, readNumber("#session-rate") || 0);
  const projectedCoins = rate > 0 ? (rate / 3600000) * elapsedMs : 0;
  setText("#session-elapsed", formatDuration(elapsedMs));
  setText("#session-coins", formatCoins(projectedCoins));
}

function applyMethodDefaults(updateRouteInputs = true) {
  const methodKey = document.querySelector("#calc-method").value || "jade";
  const method = PROFIT_METHODS[methodKey] || PROFIT_METHODS.jade;
  const fallback = method.type === "gemstone"
    ? productSellPrice(method.flawlessId)
    : productSellPrice(method.productId);

  if (updateRouteInputs) {
    setInputValue("#calc-blocks", method.routeCap);
    setInputValue("#calc-uptime", method.uptime);
    setInputValue("#calc-spread", 0);
  }

  if (fallback) setInputValue("#calc-price", Math.round(fallback));
}

function productSellPrice(productId) {
  return currentBazaarProducts.find((product) => product.id === productId)?.sellPrice || 0;
}

function estimateBlocksPerMinute(miningSpeed, blockStrength, routeCap) {
  const ticks = breakTicks(miningSpeed, blockStrength);
  const theoretical = ticks <= 0 ? 1200 : 1200 / ticks;
  return Math.max(0, Math.min(theoretical, routeCap));
}

function breakTicks(miningSpeed, blockStrength) {
  const speed = Math.max(Number(miningSpeed || 0), 1);
  const strength = Math.max(Number(blockStrength || 1), 1);
  const preRoundedTicks = (30 * strength) / speed;
  const roundedTicks = Math.round(preRoundedTicks);
  if (roundedTicks === 0) return 0;
  if (roundedTicks >= 1 && roundedTicks < 4) return 4;
  return roundedTicks;
}

function createProgressRow(label, value, max) {
  const row = document.createElement("div");
  row.className = "collection-row";

  const top = document.createElement("div");
  top.className = "row-top";
  top.append(createText("strong", label), createText("span", formatNumber(value)));

  const track = document.createElement("div");
  track.className = "progress-track";
  const fill = document.createElement("div");
  fill.className = "progress-fill";
  fill.style.width = `${clamp((value / max) * 100, value > 0 ? 4 : 0, 100)}%`;
  track.append(fill);

  row.append(top, track);
  return row;
}

function renderChips(selector, values, type = "") {
  const container = document.querySelector(selector);
  const entries = values.length ? values : ["Not detected"];
  container.replaceChildren(...entries.map((value) => createText("span", value, `chip ${chipTone(value, type)}`.trim())));
}

function renderKeyValues(selector, rows) {
  const container = document.querySelector(selector);
  container.replaceChildren(
    ...rows.map(([label, value, collapsible]) => {
      const row = document.createElement("div");
      row.className = "detail-row";
      const cleanValue = value || "None detected";
      if (collapsible && cleanValue.length > 70) {
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = compactDetail(cleanValue);
        const body = createText("p", cleanValue);
        details.append(summary, body);
        row.append(createText("span", label), details);
      } else {
        row.append(createText("span", label), createText("strong", cleanValue));
      }
      return row;
    }),
  );
}

function renderWarnings(selector, warnings) {
  const list = document.querySelector(selector);
  const entries = warnings.length ? warnings : ["No obvious issues detected from available API data."];
  list.replaceChildren(...entries.map((warning) => createText("li", warning)));
}

function gemstoneSummary(gemstones = {}) {
  if (!gemstones.total) return "None detected";
  const parts = [
    `${gemstones.total} total`,
    gemstones.perfect ? `${gemstones.perfect} perfect` : "",
    gemstones.flawless ? `${gemstones.flawless} flawless` : "",
    gemstones.topaz ? `${gemstones.topaz} topaz` : "",
  ].filter(Boolean);
  return parts.join(", ");
}

function objectSummary(value = {}) {
  const entries = Object.entries(value);
  if (!entries.length) return "";
  return entries.map(([key, count]) => `${key}${count > 1 ? ` x${count}` : ""}`).join(", ");
}

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusDot.classList.toggle("error", isError);
  if (isError) {
    statusTitle.textContent = getStatusTitle(message);
    statusMessage.textContent = message;
    statusBanner.hidden = false;
    statusBanner.classList.add("error");
  } else if (/Loaded|Sample/i.test(message)) {
    statusTitle.textContent = "Loaded";
    statusMessage.textContent = message;
    statusBanner.hidden = false;
    statusBanner.classList.remove("error");
  } else {
    statusBanner.hidden = true;
  }
}

function updateDevKeyStatus() {
  const active = Boolean(devApiKey);
  devKeyStatus.textContent = active ? "Dev key active for this browser session" : "No dev key active";
  devKeyStatus.classList.toggle("active", active);
}

function getStatusTitle(message) {
  if (/Invalid Hypixel API key|HYPIXEL_API_KEY/i.test(message)) return "API key problem";
  if (/Player not found|username/i.test(message)) return "Player not found";
  if (/no SkyBlock profiles|private/i.test(message)) return "No public SkyBlock data";
  if (/Cannot reach|Hypixel API is unavailable|try again/i.test(message)) return "API unavailable";
  return "Lookup failed";
}

function normalizeLookupError(error) {
  const message = error?.message || "MinePulse request failed";
  
  if (/Failed to fetch|NetworkError|Load failed/i.test(message)) {
    return "Cannot reach /api/mining-helper. Open this through `npm run dev` after `npm install`, or deploy to Vercel. Opening index.html directly only supports Sample mode.";
  }
  if (/Invalid API key/i.test(message)) {
    return "Hypixel rejected the MinePulse API key. The key may still need approval or the IP whitelist may not include this server.";
  }
  if (/Forbidden|403/i.test(message)) {
    return "Hypixel rejected the request. Check that the API key is approved and this server IP is whitelisted.";
  }
  if (/429|rate limit/i.test(message)) {
    return "Hypixel rate limit reached. Wait a bit and try again.";
  }
  if (/not found|no such user|username was not found/i.test(message)) {
    return "Player not found. Check the username spelling and try again.";
  }
  if (/no skyblock|no profiles|invalid profile/i.test(message)) {
    return "This player has no SkyBlock profiles or they are private. Try a different account.";
  }
  if (/Hypixel API|Request failed: 5|502|503|504/i.test(message)) {
    return "Hypixel API is unavailable or slow right now. Try again in a minute.";
  }
  
  return message;
}

function setDebugSummary(message) {
  debugSummary.replaceChildren(createText("span", message));
}

function addDebug(message, type = "info") {
  const item = document.createElement("li");
  item.className = `debug-${type}`;
  const time = new Date().toLocaleTimeString();
  item.append(createText("span", time), createText("strong", type.toUpperCase()), createText("p", message));
  debugLog.prepend(item);
  if (!debugPanel.hidden) setDebugSummary(message);
}

function setLoading(isLoading) {
  form.classList.toggle("is-loading", isLoading);
  form.querySelector("button").disabled = isLoading;
}

function setText(selector, value) {
  document.querySelector(selector).textContent = value ?? "--";
}

function setInputValue(selector, value) {
  if (Number.isFinite(Number(value))) document.querySelector(selector).value = value;
}

function readNumber(selector) {
  return Number(document.querySelector(selector).value || 0);
}

function createText(tag, text, className = "") {
  const element = document.createElement(tag);
  element.textContent = text ?? "";
  if (className) element.className = className;
  return element;
}

function chipTone(value, type) {
  const text = String(value || "");
  if (/Divan|Perfect|655|Divan's Drill|Scatha|Bal|Quick Claw/i.test(text)) return "chip-good";
  if (/Sorrow|Glossy Mineral|Titanium/i.test(text)) return "chip-mid";
  if (type && /Not detected/i.test(text)) return "chip-warn";
  return "";
}

function compactDetail(value) {
  const parts = String(value || "").split(", ");
  if (parts.length <= 4) return value;
  return `${parts.slice(0, 4).join(", ")} +${parts.length - 4} more`;
}

function safeStringify(value) {
  return JSON.stringify(value, (key, nestedValue) => {
    if (/key|token|secret/i.test(key)) return "[redacted]";
    return nestedValue;
  }, 2).slice(0, 18000);
}

async function copyText(text, successMessage) {
  if (!text) {
    addDebug("Nothing to copy", "warn");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    addDebug(successMessage, "success");
  } catch {
    addDebug("Clipboard copy failed; select the text manually", "warn");
  }
}

function readSessionValue(key) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return "";
  }
}

function writeSessionValue(key, value) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    addDebug("Browser blocked session storage; key will only stay until refresh", "warn");
  }
}

function removeSessionValue(key) {
  try {
    sessionStorage.removeItem(key);
  } catch {
    // Nothing to do if storage is blocked.
  }
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Number(value || 0));
}

function formatCompactNumber(value) {
  const amount = Number(value || 0);
  if (amount >= 1000000000) return `${formatDecimal(amount / 1000000000)}b`;
  if (amount >= 1000000) return `${formatDecimal(amount / 1000000)}m`;
  if (amount >= 10000) return `${formatDecimal(amount / 1000)}k`;
  return formatNumber(amount);
}

function formatDecimal(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(Number(value || 0));
}

function formatCoins(value) {
  const amount = Number(value || 0);
  if (amount >= 1000000000) return `${formatDecimal(amount / 1000000000)}b`;
  if (amount >= 1000000) return `${formatDecimal(amount / 1000000)}m`;
  if (amount >= 1000) return `${formatDecimal(amount / 1000)}k`;
  return formatNumber(amount);
}

function formatDuration(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function titleCase(value) {
  return String(value || "").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

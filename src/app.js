const MINING_HELPER_API = "/api/mining-helper";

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
const devPingBackendButton = document.querySelector("#dev-ping-backend");
const devCopyRawButton = document.querySelector("#dev-copy-raw");
const devCopyLogButton = document.querySelector("#dev-copy-log");
const devResetUiButton = document.querySelector("#dev-reset-ui");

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
    const requestUrl = buildLookupUrl(username, profileTarget);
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
    addDebug("Pinging /api/health", "request");
    const response = await fetch("/api/health");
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

function buildLookupUrl(username, profileTarget) {
  const params = new URLSearchParams({ username });
  if (profileTarget) params.set("profile", profileTarget);
  return `${MINING_HELPER_API}?${params.toString()}`;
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
  setText("#hotm-level", `${stats.hotmLevel || 0} / 10`);
  setText("#hotm-xp", `${formatNumber(stats.hotmXp || 0)} XP`);
  
  renderPowder("mithril", stats.powders?.mithril);
  renderPowder("gemstone", stats.powders?.gemstone);
  renderPowder("glacite", stats.powders?.glacite);
  
  setText("#commissions-total", formatNumber(stats.commissions?.total || 0));
  setText(
    "#commission-breakdown",
    `${formatNumber(stats.commissions?.dwarvenMines || 0)} Dwarven / ${formatNumber(stats.commissions?.crystalHollows || 0)} Hollows`,
  );
  setText("#nucleus-runs", stats.nucleusRuns ? formatNumber(stats.nucleusRuns) : "Unknown");
}

function renderPowder(type, powder) {
  setText(`#${type}-powder`, powder?.available ? formatNumber(powder.current) : "Unknown");
  setText(`#${type}-spent`, powder?.available ? `${formatNumber(powder.spent)} spent` : "If available");
}

function renderSetup(setup) {
  if (!setup) return;
  
  setText("#setup-tool", setup.tool?.name || "Not detected");
  setText("#setup-pet", setup.pet ? `${setup.pet.tier || ""} ${setup.pet.name || ""}`.trim() : "Not detected");
  setText("#setup-pet-item", setup.petItem || setup.pet?.petItem || "Not detected");
  setText("#decoded-items", formatNumber(setup.decodedItemCount || 0));

  renderChips("#armor-list", setup.armor?.map((item) => item?.name).filter(Boolean) || []);
  renderChips("#equipment-list", setup.equipment?.map((item) => item?.name).filter(Boolean) || []);

  const details = [
    ["Gemstones", gemstoneSummary(setup.gemstones)],
    ["Reforges", objectSummary(setup.reforges)],
    ["Enchants", objectSummary(setup.enchants)],
    ["Drill Parts", objectSummary(setup.drillParts)],
    ["Divan Slots", objectSummary(setup.divanSlots)],
  ];
  renderKeyValues("#gear-details", details);
  renderWarnings("#upgrade-warnings", setup.warnings || []);
}

function renderEstimates(estimates) {
  setText("#est-mining-fortune", formatNumber(estimates.miningFortune));
  setText("#est-gem-fortune", formatNumber(estimates.gemstoneFortune));
  setText("#est-speed", formatNumber(estimates.miningSpeed));
  setText("#est-pristine", formatDecimal(estimates.pristine));
  setText("#est-spread", formatNumber(estimates.miningSpread));
  setText("#setup-score", `${formatNumber(estimates.setupScore)} / 100`);
  setText("#coins-hour", formatCoins(estimates.coinsPerHour));
  setText("#estimate-note", estimates.disclaimer || "Estimated values are calculated by MinePulse.");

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
  setText("#collection-total", formatNumber(total));
  const container = document.querySelector("#collection-list");
  container.replaceChildren(
    ...(collections.length ? collections : [{ label: "No mining collection data", amount: 0 }]).map((collection) =>
      createProgressRow(collection.label, collection.amount, max),
    ),
  );
}

function renderBazaar(products) {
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
  renderManualCalculator();
}

function renderNotes(notes, disclaimer) {
  renderWarnings("#notes-list", [...notes, disclaimer].filter(Boolean));
}

function renderManualCalculator() {
  const fortune = Math.max(0, readNumber("#calc-fortune") || 0);
  const gemstoneFortune = Math.max(0, readNumber("#calc-gem-fortune") || 0);
  const speed = Math.max(1, readNumber("#calc-speed") || 1);
  const pristine = Math.max(0, readNumber("#calc-pristine") || 0);
  const blocksPerMinute = Math.max(1, readNumber("#calc-blocks") || 1);
  const gemPrice = Math.max(1, readNumber("#calc-price") || 1);
  
  const fortuneMultiplier = 1 + (fortune + gemstoneFortune) / 100;
  const speedMultiplier = Math.max(speed / 6000, 0.15);
  const pristineMultiplier = 1 + pristine / 12;
  const coinsPerHour = blocksPerMinute * 60 * fortuneMultiplier * speedMultiplier * pristineMultiplier * (gemPrice / 160);

  setText("#manual-output", formatCoins(coinsPerHour));
}

function renderSession() {
  const elapsedMs = savedElapsedMs + (sessionRunning ? Date.now() - sessionStartedAt : 0);
  const rate = Math.max(0, readNumber("#session-rate") || 0);
  const projectedCoins = rate > 0 ? (rate / 3600000) * elapsedMs : 0;
  setText("#session-elapsed", formatDuration(elapsedMs));
  setText("#session-coins", formatCoins(projectedCoins));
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

function renderChips(selector, values) {
  const container = document.querySelector(selector);
  const entries = values.length ? values : ["Not detected"];
  container.replaceChildren(...entries.map((value) => createText("span", value, "chip")));
}

function renderKeyValues(selector, rows) {
  const container = document.querySelector(selector);
  container.replaceChildren(
    ...rows.map(([label, value]) => {
      const row = document.createElement("div");
      row.className = "detail-row";
      row.append(createText("span", label), createText("strong", value || "None detected"));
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
    return "Cannot reach the server. Make sure the API is running (run 'npm start' or 'vercel dev') or use the Sample button to test the dashboard.";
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

const HYPIXEL_API = "https://api.hypixel.net/v2/skyblock/profiles";
const MOJANG_API = "https://api.mojang.com/users/profiles/minecraft";

const form = document.querySelector("#lookup-form");
const menuButton = document.querySelector("#menu-button");
const sampleButton = document.querySelector("#sample-button");
const profileSelect = document.querySelector("#profile-select");
const statusText = document.querySelector("#connection-status");
const statusDot = document.querySelector(".status-dot");
const usernameInput = document.querySelector("#username");
const apiKeyInput = document.querySelector("#api-key");

let loadedProfiles = [];
let activeUuid = "";

const miningCollections = [
  "COBBLESTONE",
  "COAL",
  "IRON_INGOT",
  "GOLD_INGOT",
  "DIAMOND",
  "EMERALD",
  "REDSTONE",
  "LAPIS_LAZULI",
  "MITHRIL_ORE",
  "GEMSTONE_COLLECTION",
  "HARD_STONE",
  "NETHERRACK",
  "SAND",
  "ENDER_STONE",
  "OBSIDIAN",
  "QUARTZ",
  "GLOWSTONE_DUST",
];

const sampleResponse = {
  uuid: "sample-player",
  profiles: [
    {
      cute_name: "Ruby",
      selected: true,
      members: {
        "sample-player": {
          player_data: {
            experience: {
              SKILL_MINING: 18542000,
            },
          },
          mining_core: {
            experience: 76250,
            powder_mithril: 482300,
            powder_mithril_total: 745000,
            powder_gemstone: 192000,
            powder_gemstone_total: 418000,
          },
          commissions: {
            total: 742,
            milestone: 4,
            completions: {
              crystal_hollows: 281,
              dwarven_mines: 461,
            },
          },
          collection: {
            COBBLESTONE: 1250000,
            COAL: 318000,
            IRON_INGOT: 489000,
            GOLD_INGOT: 392000,
            DIAMOND: 920000,
            EMERALD: 221000,
            REDSTONE: 1180000,
            LAPIS_LAZULI: 675000,
            MITHRIL_ORE: 864000,
            GEMSTONE_COLLECTION: 223000,
            HARD_STONE: 1475000,
          },
        },
      },
    },
    {
      cute_name: "Jade",
      selected: false,
      members: {
        "sample-player": {
          player_data: {
            experience: {
              SKILL_MINING: 4290000,
            },
          },
          mining_core: {
            experience: 18400,
            powder_mithril: 156000,
            powder_mithril_total: 211000,
            powder_gemstone: 39000,
            powder_gemstone_total: 57000,
          },
          commissions: {
            total: 184,
            completions: {
              crystal_hollows: 44,
              dwarven_mines: 140,
            },
          },
          collection: {
            COBBLESTONE: 280000,
            COAL: 91000,
            IRON_INGOT: 74000,
            DIAMOND: 155000,
            MITHRIL_ORE: 112000,
            HARD_STONE: 190000,
          },
        },
      },
    },
  ],
};

menuButton.addEventListener("click", () => {
  document.body.classList.toggle("sidebar-collapsed");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  const apiKey = apiKeyInput.value.trim();

  if (!username || !apiKey) {
    setStatus("Add a username and API key first", true);
    return;
  }

  try {
    setStatus("Resolving player...");
    const uuid = await resolveUuid(username);
    setStatus("Loading SkyBlock profiles...");
    const profiles = await fetchProfiles(uuid, apiKey);
    loadProfiles({ uuid, profiles });
    setStatus(`Loaded ${profiles.length} profile${profiles.length === 1 ? "" : "s"} for ${username}`);
  } catch (error) {
    setStatus(error.message, true);
  }
});

sampleButton.addEventListener("click", () => {
  loadProfiles(sampleResponse);
  setStatus("Sample mining profile loaded");
});

profileSelect.addEventListener("change", () => {
  renderProfile(Number(profileSelect.value));
});

async function resolveUuid(username) {
  const response = await fetch(`${MOJANG_API}/${encodeURIComponent(username)}`);
  if (response.status === 204 || response.status === 404) {
    throw new Error("Minecraft username was not found");
  }
  if (!response.ok) {
    throw new Error("Could not reach Mojang profile lookup");
  }
  const data = await response.json();
  return data.id;
}

async function fetchProfiles(uuid, apiKey) {
  const response = await fetch(`${HYPIXEL_API}?uuid=${uuid}`, {
    headers: {
      "API-Key": apiKey,
    },
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.success === false) {
    throw new Error(data.cause || "Hypixel API request failed");
  }
  if (!Array.isArray(data.profiles) || data.profiles.length === 0) {
    throw new Error("No SkyBlock profiles were returned for this player");
  }

  return data.profiles;
}

function loadProfiles({ uuid, profiles }) {
  activeUuid = uuid;
  loadedProfiles = profiles;
  profileSelect.disabled = false;
  profileSelect.innerHTML = "";

  profiles.forEach((profile, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `${profile.cute_name || `Profile ${index + 1}`}${profile.selected ? " - selected" : ""}`;
    option.selected = Boolean(profile.selected);
    profileSelect.append(option);
  });

  const selectedIndex = profiles.findIndex((profile) => profile.selected);
  renderProfile(selectedIndex >= 0 ? selectedIndex : 0);
}

function renderProfile(index) {
  const profile = loadedProfiles[index];
  if (!profile) return;

  const member = getMember(profile);
  const miningXp = getNumber(member, [
    ["player_data", "experience", "SKILL_MINING"],
    ["experience_skill_mining"],
  ]);
  const hotmXp = getNumber(member, [["mining_core", "experience"]]);
  const mithrilCurrent = getNumber(member, [["mining_core", "powder_mithril"]]);
  const mithrilTotal = getNumber(member, [["mining_core", "powder_mithril_total"]]);
  const gemstoneCurrent = getNumber(member, [["mining_core", "powder_gemstone"]]);
  const gemstoneTotal = getNumber(member, [["mining_core", "powder_gemstone_total"]]);

  document.querySelector("#profile-name").textContent = profile.cute_name || `Profile ${index + 1}`;
  document.querySelector("#mining-level").textContent = formatLevel(miningLevelFromXp(miningXp), 60);
  document.querySelector("#mining-xp").textContent = `${formatNumber(miningXp)} XP`;
  document.querySelector("#hotm-level").textContent = formatLevel(hotmLevelFromXp(hotmXp), 10);
  document.querySelector("#hotm-xp").textContent = `${formatNumber(hotmXp)} XP`;
  document.querySelector("#mithril-powder").textContent = formatNumber(mithrilCurrent);
  document.querySelector("#mithril-spent").textContent = `${formatNumber(Math.max(mithrilTotal - mithrilCurrent, 0))} spent`;
  document.querySelector("#gemstone-powder").textContent = formatNumber(gemstoneCurrent);
  document.querySelector("#gemstone-spent").textContent = `${formatNumber(Math.max(gemstoneTotal - gemstoneCurrent, 0))} spent`;

  renderCommissions(member);
  renderCollections(member);
}

function getMember(profile) {
  const members = profile.members || {};
  return members[activeUuid] || members[normalizeUuid(activeUuid)] || Object.values(members)[0] || {};
}

function renderCommissions(member) {
  const completions = member.commissions?.completions || {};
  const total = Number(member.commissions?.total || Object.values(completions).reduce((sum, value) => sum + Number(value || 0), 0));
  const rows = [
    ["Dwarven Mines", Number(completions.dwarven_mines || 0)],
    ["Crystal Hollows", Number(completions.crystal_hollows || 0)],
    ["Total Commissions", total],
  ];

  document.querySelector("#commissions-total").textContent = formatNumber(total);
  document.querySelector("#commission-bars").replaceChildren(
    ...rows.map(([label, value]) => createBarRow(label, value, Math.max(total, 1))),
  );
}

function renderCollections(member) {
  const collection = member.collection || {};
  const rows = miningCollections
    .map((key) => [formatCollectionName(key), Number(collection[key] || 0)])
    .filter(([, value]) => value > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const total = rows.reduce((sum, [, value]) => sum + value, 0);

  document.querySelector("#collection-total").textContent = formatNumber(total);
  document.querySelector("#collection-list").replaceChildren(
    ...(rows.length ? rows : [["No mining collection data", 0]]).map(([label, value]) =>
      createCollectionRow(label, value, Math.max(rows[0]?.[1] || 1, 1)),
    ),
  );
}

function createBarRow(label, value, max) {
  const row = document.createElement("div");
  row.className = "bar-row";
  row.innerHTML = `
    <div class="row-top"><strong>${label}</strong><span>${formatNumber(value)}</span></div>
    <div class="progress-track"><div class="progress-fill" style="width: ${clamp((value / max) * 100, 4, 100)}%"></div></div>
  `;
  return row;
}

function createCollectionRow(label, value, max) {
  const row = document.createElement("div");
  row.className = "collection-row";
  row.innerHTML = `
    <div class="row-top"><strong>${label}</strong><span>${formatNumber(value)}</span></div>
    <div class="progress-track"><div class="progress-fill" style="width: ${clamp((value / max) * 100, 4, 100)}%"></div></div>
  `;
  return row;
}

function getNumber(source, paths) {
  for (const path of paths) {
    let current = source;
    for (const key of path) current = current?.[key];
    if (Number.isFinite(Number(current))) return Number(current);
  }
  return 0;
}

function miningLevelFromXp(xp) {
  const levelXp = [
    50, 125, 200, 300, 500, 750, 1000, 1500, 2000, 3500, 5000, 7500, 10000, 15000, 20000,
    30000, 50000, 75000, 100000, 200000, 300000, 400000, 500000, 600000, 700000, 800000,
    900000, 1000000, 1100000, 1200000, 1300000, 1400000, 1500000, 1600000, 1700000,
    1800000, 1900000, 2000000, 2100000, 2200000, 2300000, 2400000, 2500000, 2600000,
    2750000, 2900000, 3100000, 3400000, 3700000, 4000000, 4300000, 4600000, 4900000,
    5200000, 5500000, 5800000, 6100000, 6400000, 6700000, 7000000,
  ];
  return levelFromTable(xp, levelXp);
}

function hotmLevelFromXp(xp) {
  return levelFromTable(xp, [0, 3000, 9000, 25000, 60000, 100000, 150000, 210000, 290000, 390000]);
}

function levelFromTable(xp, table) {
  let remaining = xp;
  let level = 0;
  for (const required of table) {
    if (remaining < required) break;
    remaining -= required;
    level += 1;
  }
  return level;
}

function formatLevel(level, cap) {
  return `${Math.min(level, cap)} / ${cap}`;
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value || 0);
}

function formatCollectionName(key) {
  return key
    .replace("_COLLECTION", "")
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function normalizeUuid(uuid) {
  return uuid.replace(/-/g, "");
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusDot.classList.toggle("error", isError);
}

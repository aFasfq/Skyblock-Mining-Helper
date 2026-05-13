const zlib = require("zlib");
const { promisify } = require("util");

const gunzip = promisify(zlib.gunzip);
const HYPIXEL_PROFILES_URL = "https://api.hypixel.net/v2/skyblock/profiles";
const HYPIXEL_BAZAAR_URL = "https://api.hypixel.net/v2/skyblock/bazaar";
const MOJANG_API = "https://api.mojang.com/users/profiles/minecraft";

let nbt = null;
try {
  nbt = require("prismarine-nbt");
} catch {
  nbt = null;
}

const COLLECTION_KEYS = [
  ["GEMSTONE_COLLECTION", "Gemstone"],
  ["HARD_STONE", "Hard Stone"],
  ["MITHRIL_ORE", "Mithril"],
  ["GOLD_INGOT", "Gold"],
  ["GLACITE", "Glacite"],
  ["TUNGSTEN", "Tungsten"],
  ["UMBER", "Umber"],
  ["REDSTONE", "Redstone"],
  ["DIAMOND", "Diamond"],
  ["COAL", "Coal"],
  ["IRON_INGOT", "Iron"],
  ["EMERALD", "Emerald"],
  ["LAPIS_LAZULI", "Lapis"],
  ["QUARTZ", "Quartz"],
  ["OBSIDIAN", "Obsidian"],
];

const BAZAAR_PRODUCTS = [
  ["ROUGH_RUBY_GEM", "Rough Ruby"],
  ["FLAWED_RUBY_GEM", "Flawed Ruby"],
  ["ENCHANTED_HARD_STONE", "Enchanted Hard Stone"],
  ["ENCHANTED_MITHRIL", "Enchanted Mithril"],
  ["ENCHANTED_GOLD", "Enchanted Gold"],
  ["ROUGH_JADE_GEM", "Rough Jade"],
  ["FLAWED_JADE_GEM", "Flawed Jade"],
  ["FLAWLESS_RUBY_GEM", "Flawless Ruby"],
  ["FLAWLESS_JADE_GEM", "Flawless Jade"],
  ["ROUGH_AMBER_GEM", "Rough Amber"],
  ["FLAWED_AMBER_GEM", "Flawed Amber"],
  ["FLAWLESS_AMBER_GEM", "Flawless Amber"],
  ["ROUGH_SAPPHIRE_GEM", "Rough Sapphire"],
  ["FLAWED_SAPPHIRE_GEM", "Flawed Sapphire"],
  ["FLAWLESS_SAPPHIRE_GEM", "Flawless Sapphire"],
  ["ROUGH_AMETHYST_GEM", "Rough Amethyst"],
  ["FLAWED_AMETHYST_GEM", "Flawed Amethyst"],
  ["FLAWLESS_AMETHYST_GEM", "Flawless Amethyst"],
  ["ROUGH_TOPAZ_GEM", "Rough Topaz"],
  ["FLAWED_TOPAZ_GEM", "Flawed Topaz"],
  ["FLAWLESS_TOPAZ_GEM", "Flawless Topaz"],
  ["ROUGH_JASPER_GEM", "Rough Jasper"],
  ["FLAWED_JASPER_GEM", "Flawed Jasper"],
  ["FLAWLESS_JASPER_GEM", "Flawless Jasper"],
  ["PERFECT_RUBY_GEM", "Perfect Ruby"],
  ["PERFECT_JADE_GEM", "Perfect Jade"],
  ["PERFECT_AMBER_GEM", "Perfect Amber"],
  ["PERFECT_TOPAZ_GEM", "Perfect Topaz"],
  ["ENCHANTED_GLACITE", "Enchanted Glacite"],
  ["ENCHANTED_TUNGSTEN", "Enchanted Tungsten"],
  ["ENCHANTED_UMBER", "Enchanted Umber"],
];

const PROFIT_METHODS = {
  jade: { type: "gemstone", roughId: "ROUGH_JADE_GEM", flawedId: "FLAWED_JADE_GEM", flawlessId: "FLAWLESS_JADE_GEM", strength: 3000, baseDrops: 4, routeCap: 250, uptime: 0.82 },
  ruby: { type: "gemstone", roughId: "ROUGH_RUBY_GEM", flawedId: "FLAWED_RUBY_GEM", flawlessId: "FLAWLESS_RUBY_GEM", strength: 2300, baseDrops: 4, routeCap: 280, uptime: 0.84 },
  sapphire: { type: "gemstone", roughId: "ROUGH_SAPPHIRE_GEM", flawedId: "FLAWED_SAPPHIRE_GEM", flawlessId: "FLAWLESS_SAPPHIRE_GEM", strength: 3000, baseDrops: 4, routeCap: 240, uptime: 0.78 },
  amber: { type: "gemstone", roughId: "ROUGH_AMBER_GEM", flawedId: "FLAWED_AMBER_GEM", flawlessId: "FLAWLESS_AMBER_GEM", strength: 3000, baseDrops: 4, routeCap: 240, uptime: 0.78 },
  topaz: { type: "gemstone", roughId: "ROUGH_TOPAZ_GEM", flawedId: "FLAWED_TOPAZ_GEM", flawlessId: "FLAWLESS_TOPAZ_GEM", strength: 3800, baseDrops: 4, routeCap: 210, uptime: 0.72 },
  jasper: { type: "gemstone", roughId: "ROUGH_JASPER_GEM", flawedId: "FLAWED_JASPER_GEM", flawlessId: "FLAWLESS_JASPER_GEM", strength: 4800, baseDrops: 4, routeCap: 190, uptime: 0.7 },
  hardstone: { type: "resource", productId: "ENCHANTED_HARD_STONE", strength: 50, baseDrops: 1, unitsPerProduct: 576, routeCap: 900, uptime: 0.9 },
  mithril: { type: "resource", productId: "ENCHANTED_MITHRIL", strength: 800, baseDrops: 2, unitsPerProduct: 160, routeCap: 420, uptime: 0.82 },
  glacite: { type: "resource", productId: "ENCHANTED_GLACITE", strength: 6000, baseDrops: 1, unitsPerProduct: 160, routeCap: 150, uptime: 0.72 },
  tungsten: { type: "resource", productId: "ENCHANTED_TUNGSTEN", strength: 5600, baseDrops: 2, unitsPerProduct: 160, routeCap: 160, uptime: 0.72 },
  umber: { type: "resource", productId: "ENCHANTED_UMBER", strength: 5600, baseDrops: 2, unitsPerProduct: 160, routeCap: 160, uptime: 0.72 },
};

const MINING_XP_TABLE = [
  50, 125, 200, 300, 500, 750, 1000, 1500, 2000, 3500, 5000, 7500, 10000, 15000, 20000,
  30000, 50000, 75000, 100000, 200000, 300000, 400000, 500000, 600000, 700000, 800000,
  900000, 1000000, 1100000, 1200000, 1300000, 1400000, 1500000, 1600000, 1700000,
  1800000, 1900000, 2000000, 2100000, 2200000, 2300000, 2400000, 2500000, 2600000,
  2750000, 2900000, 3100000, 3400000, 3700000, 4000000, 4300000, 4600000, 4900000,
  5200000, 5500000, 5800000, 6100000, 6400000, 6700000, 7000000,
];

const HOTM_XP_TABLE = [0, 3000, 9000, 25000, 60000, 100000, 150000, 210000, 290000, 390000];

module.exports = async function handler(request, response) {
  const username = String(request.query?.username || "").trim();
  const requestedProfile = String(request.query?.profile || "").trim();
  const devApiKey = getHeader(request, "x-dev-hypixel-key");
  const apiKey = String(devApiKey || process.env.HYPIXEL_API_KEY || "").trim();

  if (!apiKey || apiKey === "replace-with-your-hypixel-api-key") {
    response.status(500).json({ 
      success: false, 
      cause: "Server is not configured with a valid HYPIXEL_API_KEY. Please set the environment variable with your Hypixel API key." 
    });
    return;
  }

  if (!username) {
    response.status(400).json({ success: false, cause: "Please enter a Minecraft username" });
    return;
  }

  try {
    const player = await resolvePlayer(username);
    const [profilePayload, bazaarPayload] = await Promise.all([
      fetchJson(`${HYPIXEL_PROFILES_URL}?uuid=${player.uuid}`, { "API-Key": apiKey }),
      fetchJson(HYPIXEL_BAZAAR_URL),
    ]);

    if (profilePayload.success === false) {
      const cause = profilePayload.cause || "Failed to fetch Hypixel profile data";
      const status = getHypixelErrorStatus(cause);
      response.status(status).json({
        success: false, 
        cause: cause.includes("Invalid API key") ? "Invalid Hypixel API key configured" : cause 
      });
      return;
    }

    const profiles = Array.isArray(profilePayload.profiles) ? profilePayload.profiles : [];
    if (profiles.length === 0) {
      response.status(404).json({ success: false, cause: "This player has no SkyBlock profiles" });
      return;
    }

    const profileChoice = chooseProfile(profiles, requestedProfile, player.uuid);
    const selectedProfile = profileChoice.profile;

    if (!selectedProfile) {
      response.status(404).json({ success: false, cause: "Could not select a valid SkyBlock profile" });
      return;
    }

    const member = getMember(selectedProfile, player.uuid);
    if (!member || Object.keys(member).length === 0) {
      response.status(404).json({ success: false, cause: "Could not load profile member data" });
      return;
    }

    const bazaar = parseBazaar(bazaarPayload.products || {});
    const decodedItems = await decodeMemberItems(member);
    const pets = parsePets(member);
    const apiStats = parseApiStats(member);
    const setup = analyzeSetup(decodedItems, pets);
    const estimates = estimateStats(apiStats, setup, bazaar);

    response.status(200).json({
      success: true,
      generatedAt: new Date().toISOString(),
      player,
      profiles: profiles.map((profile) => summarizeProfile(profile, player.uuid)),
      selectedProfile: {
        id: selectedProfile.profile_id || selectedProfile.profileId || selectedProfile.cute_name,
        name: selectedProfile.cute_name || "Unknown",
        selectionReason: profileChoice.reason,
      },
      apiStats,
      setup,
      estimates,
      bazaar,
      notes: buildNotes(decodedItems),
      debug: {
        usingDevApiKey: Boolean(devApiKey),
        requestedProfile: requestedProfile || null,
        resolvedProfile: selectedProfile.cute_name || "Unknown",
        profileNames: profiles.map((profile) => profile.cute_name || "Unknown"),
        memberUuidFound: Boolean(member && Object.keys(member).length),
        nbtAvailable: Boolean(nbt),
        decodedItemCount: decodedItems.length,
        containerAvailability: getContainerAvailability(member),
        bazaarProductCount: bazaar.products.length,
      },
    });
  } catch (error) {
    const message = error?.message || "MinePulse request failed";
    const status = error?.status || 500;
    const isNetworkError = /Failed to fetch|NetworkError|Load failed|ECONNREFUSED/i.test(message);
    const isUsernameError = /not found|no such user|Request failed: 404/i.test(message);
    
    let cause = message;
    let responseStatus = status;
    if (isNetworkError) {
      cause = "Could not reach Hypixel API. Please try again or check the status page.";
      responseStatus = 503;
    } else if (isUsernameError) {
      cause = "Minecraft username was not found. Please check the spelling.";
      responseStatus = 404;
    } else if (/Request failed: 429/i.test(message)) {
      cause = "Hypixel rate limit reached. Please wait and try again.";
      responseStatus = 429;
    } else if (/Request failed: 5/i.test(message)) {
      cause = "Hypixel API is unavailable or slow right now. Please try again soon.";
      responseStatus = 503;
    }
    
    response.status(responseStatus).json({
      success: false,
      cause,
    });
  }
};

function getHeader(request, name) {
  const headers = request.headers || {};
  return headers[name] || headers[name.toLowerCase()] || headers[name.toUpperCase()] || "";
}

function getHypixelErrorStatus(cause) {
  if (/Invalid API key/i.test(cause)) return 401;
  if (/forbidden|whitelist|not allowed/i.test(cause)) return 403;
  if (/rate limit|too many/i.test(cause)) return 429;
  return 502;
}

function chooseProfile(profiles, requestedProfile, uuid) {
  if (requestedProfile) {
    const requested = profiles.find(
      (profile) =>
        String(profile.cute_name || "").toLowerCase() === requestedProfile.toLowerCase() ||
        String(profile.profile_id || profile.profileId || "").toLowerCase() === requestedProfile.toLowerCase(),
    );
    if (requested) return { profile: requested, reason: `matched requested profile "${requestedProfile}"` };
  }

  const strongest = [...profiles]
    .map((profile) => ({ profile, score: profileScore(profile, uuid) }))
    .sort((a, b) => b.score - a.score)[0];

  if (strongest?.profile && strongest.score > 0) {
    return { profile: strongest.profile, reason: "highest mining/profile activity" };
  }

  const selected = profiles.find((profile) => profile.selected);
  if (selected) return { profile: selected, reason: "Hypixel selected profile fallback" };

  return { profile: profiles[0], reason: "first returned profile" };
}

function summarizeProfile(profile, uuid) {
  const member = getMember(profile, uuid);
  return {
    id: profile.profile_id || profile.profileId || profile.cute_name,
    name: profile.cute_name || "Unknown",
    selected: Boolean(profile.selected),
    miningXp: getNumber(member, [
      ["player_data", "experience", "SKILL_MINING"],
      ["experience_skill_mining"],
    ]),
    hotmXp: getNumber(member, [["mining_core", "experience"]]),
  };
}

function profileScore(profile, uuid) {
  const summary = summarizeProfile(profile, uuid);
  return summary.miningXp + summary.hotmXp * 4 + (profile.selected ? 1 : 0);
}

async function resolvePlayer(username) {
  const data = await fetchJson(`${MOJANG_API}/${encodeURIComponent(username)}`, {}, "Mojang");
  if (!data?.id) {
    throw new Error("Minecraft username was not found");
  }
  return {
    username: data.name || username,
    uuid: data.id,
  };
}

async function fetchJson(url, headers = {}) {
  const result = await fetch(url, { headers });
  const data = await result.json().catch(() => ({}));
  if (!result.ok && data.success !== false) {
    const error = new Error(`Request failed: ${result.status}`);
    error.status = result.status;
    throw error;
  }
  return data;
}

function getMember(profile, uuid) {
  const members = profile.members || {};
  return members[uuid] || members[uuid.replace(/-/g, "")] || Object.values(members)[0] || {};
}

function parseApiStats(member) {
  const miningXp = getOptionalNumber(member, [
    ["player_data", "experience", "SKILL_MINING"],
    ["experience_skill_mining"],
  ]) ?? 0;
  const hotmXp = getOptionalNumber(member, [
    ["mining_core", "experience"],
    ["mining_core", "hotm_exp"],
    ["mining_core", "hotm_xp"],
  ]);
  const mithrilCurrent = getOptionalNumber(member, [["mining_core", "powder_mithril"]]);
  const mithrilTotal = getOptionalNumber(member, [["mining_core", "powder_mithril_total"]]);
  const gemstoneCurrent = getOptionalNumber(member, [["mining_core", "powder_gemstone"]]);
  const gemstoneTotal = getOptionalNumber(member, [["mining_core", "powder_gemstone_total"]]);
  const glaciteCurrent = getOptionalNumber(member, [
    ["mining_core", "powder_glacite"],
    ["mining_core", "powder_glacite_available"],
  ]);
  const glaciteTotal = getOptionalNumber(member, [
    ["mining_core", "powder_glacite_total"],
    ["mining_core", "powder_glacite_earned"],
  ]);
  const commissions = getCommissions(member);

  return {
    miningXp,
    miningLevel: levelFromTable(miningXp, MINING_XP_TABLE, 60),
    hotmXp,
    hotmLevel: hotmXp === null ? null : levelFromTable(hotmXp, HOTM_XP_TABLE, 10),
    powders: {
      mithril: powderSummary(mithrilCurrent, mithrilTotal),
      gemstone: powderSummary(gemstoneCurrent, gemstoneTotal),
      glacite: powderSummary(glaciteCurrent, glaciteTotal),
    },
    commissions,
    nucleusRuns: getNumber(member, [
      ["mining_core", "crystal_nucleus", "times_completed"],
      ["mining_core", "crystal_nucleus", "runs"],
      ["crystal_nucleus", "times_completed"],
    ], null),
    collections: COLLECTION_KEYS.map(([key, label]) => ({
      key,
      label,
      amount: getNumber(member, [["collection", key]]),
    })).filter((entry) => entry.amount > 0),
  };
}

function getCommissions(member) {
  const completions = member.commissions?.completions || {};
  const explicitTotal = getOptionalNumber(member, [["commissions", "total"]]);
  const completionTotal =
    Object.values(completions).reduce((sum, value) => sum + Number(value || 0), 0);
  const total = explicitTotal ?? completionTotal;

  return {
    total,
    dwarvenMines: Number(completions.dwarven_mines || 0),
    crystalHollows: Number(completions.crystal_hollows || 0),
    glaciteTunnels: Number(completions.glacite_tunnels || completions.mineshaft || 0),
    available: explicitTotal !== null || Object.keys(completions).length > 0,
  };
}

function powderSummary(current, total) {
  const safeCurrent = current ?? 0;
  const safeTotal = total ?? safeCurrent;
  return {
    current: safeCurrent,
    total: safeTotal,
    spent: Math.max(safeTotal - safeCurrent, 0),
    available: current !== null || total !== null,
  };
}

async function decodeMemberItems(member) {
  const containers = [
    ["Inventory", member.inventory?.inv_contents || member.inv_contents],
    ["Armor", member.inventory?.armor_contents || member.armor_contents],
    ["Equipment", member.inventory?.equipment_contents || member.equipment_contents],
    ["Wardrobe", member.inventory?.wardrobe_contents || member.wardrobe_contents],
    ["Ender Chest", member.inventory?.ender_chest_contents || member.ender_chest_contents],
  ];
  const decoded = [];

  for (const [source, container] of containers) {
    const items = await decodeItemContainer(container);
    for (const item of items) {
      decoded.push({ ...item, source });
    }
  }

  return decoded.filter((item) => item.name || item.skyblockId);
}

async function decodeItemContainer(container) {
  if (!nbt || !container?.data) return [];

  try {
    const buffer = Buffer.from(container.data, "base64");
    const decompressed = await gunzip(buffer);
    const parsed = await nbt.parse(decompressed);
    const simplified = nbt.simplify(parsed.parsed || parsed);
    const rawItems = simplified?.i || simplified?.value?.i || [];
    return rawItems.map(parseItem).filter(Boolean);
  } catch {
    return [];
  }
}

function parseItem(raw) {
  if (!raw || raw.Count === 0) return null;
  const tag = raw.tag || {};
  const extra = tag.ExtraAttributes || {};
  const display = tag.display || {};
  const lore = Array.isArray(display.Lore) ? display.Lore.map(cleanText) : [];
  const name = cleanText(display.Name || extra.id || raw.id || "Unknown Item");

  return {
    name,
    skyblockId: extra.id || "",
    source: "",
    rarity: detectRarity(lore),
    reforge: extra.modifier || detectReforge(name),
    enchants: Object.keys(extra.enchantments || {}),
    gemstones: parseGemstones(extra.gems || extra.gemstones || {}, lore),
    drillParts: parseDrillParts(extra),
    divanSlots: parseDivanSlots(extra, lore),
    lore,
  };
}

function parsePets(member) {
  const pets = member.pets_data?.pets || member.pets || [];
  return pets
    .map((pet) => ({
      type: pet.type || pet.name || "",
      tier: pet.tier || "",
      level: pet.level?.level || pet.level || 0,
      active: Boolean(pet.active),
      heldItem: pet.heldItem || pet.held_item || pet.petItem || "",
    }))
    .filter((pet) => pet.type);
}

function analyzeSetup(items, pets) {
  const miningItems = items.filter((item) => isMiningItem(item));
  const tool = pickBest(miningItems.filter((item) => isTool(item)), scoreTool);
  const armor = miningItems.filter((item) => isArmor(item)).slice(0, 8);
  const equipment = miningItems.filter((item) => item.source === "Equipment");
  const pet = pickBest(pets, scorePet);
  const allGemstones = miningItems.flatMap((item) => item.gemstones.map((gem) => ({ ...gem, item: item.name })));
  const warnings = buildWarnings({ tool, armor, equipment, pet, allGemstones });

  return {
    tool: summarizeItem(tool),
    armor: armor.map(summarizeItem),
    equipment: equipment.map(summarizeItem),
    pet: pet
      ? {
          name: titleCase(pet.type),
          tier: pet.tier || "Unknown",
          level: pet.level || "Unknown",
          petItem: readableId(pet.heldItem || ""),
        }
      : null,
    petItem: pet?.heldItem ? readableId(pet.heldItem) : "",
    gemstones: summarizeGemstones(allGemstones),
    reforges: summarizeList(miningItems.map((item) => item.reforge).filter(Boolean)),
    enchants: summarizeList(miningItems.flatMap((item) => item.enchants || [])),
    drillParts: summarizeList(miningItems.flatMap((item) => item.drillParts || [])),
    divanSlots: summarizeDivanSlots(armor),
    warnings,
    detectedItems: miningItems.slice(0, 24).map(summarizeItem),
    decodedItemCount: items.length,
  };
}

function estimateStats(apiStats, setup, bazaar) {
  const miningLevel = apiStats.miningLevel || 0;
  const hotmLevel = apiStats.hotmLevel || 0;
  const powderTotal =
    (apiStats.powders.mithril?.total || 0) +
    (apiStats.powders.gemstone?.total || 0) +
    (apiStats.powders.glacite?.total || 0);
  const toolName = setup.tool?.name || "";
  const armorNames = setup.armor.map((item) => item.name).join(" ");
  const petName = setup.pet?.name || "";
  const perfectGemCount = setup.gemstones.perfect || 0;

  let miningFortune = 40 + miningLevel * 4 + hotmLevel * 16 + Math.floor(powderTotal / 25000);
  let gemstoneFortune = 20 + Math.floor((apiStats.powders.gemstone?.total || 0) / 35000);
  let miningSpeed = 600 + miningLevel * 18 + hotmLevel * 95 + Math.floor(powderTotal / 8000);
  let pristine = 0;
  let miningSpread = hotmLevel >= 8 ? 120 : hotmLevel >= 6 ? 60 : 0;

  if (/Divan's Drill|Divans Drill/i.test(toolName)) {
    miningFortune += 180;
    gemstoneFortune += 80;
    miningSpeed += 1800;
  } else if (/655/.test(toolName)) {
    miningFortune += 120;
    gemstoneFortune += 55;
    miningSpeed += 1350;
  } else if (/Gemstone Gauntlet/i.test(toolName)) {
    miningFortune += 80;
    gemstoneFortune += 45;
    miningSpeed += 900;
  }

  if (/Divan/i.test(armorNames)) {
    miningFortune += 180;
    gemstoneFortune += 80;
    miningSpeed += 1250;
    pristine += 4;
  }

  if (/Scatha/i.test(petName)) {
    miningFortune += 125;
    miningSpeed += 100;
  } else if (/Bal/i.test(petName)) {
    gemstoneFortune += 80;
    miningSpeed += 180;
  }

  pristine += Math.min(perfectGemCount * 0.8, 8);
  gemstoneFortune += perfectGemCount * 18;
  miningSpeed += (setup.gemstones.fine || 0) * 20 + (setup.gemstones.flawless || 0) * 35 + perfectGemCount * 55;

  const score = clamp(
    Math.round(
      hotmLevel * 7 +
        Math.min(powderTotal / 100000, 28) +
        (setup.tool ? 12 : 0) +
        Math.min(setup.armor.length * 4, 18) +
        Math.min(perfectGemCount * 2.5, 18),
    ),
    0,
    100,
  );

  return {
    miningFortune: Math.round(miningFortune),
    gemstoneFortune: Math.round(gemstoneFortune),
    miningSpeed: Math.round(miningSpeed),
    pristine: Number(pristine.toFixed(1)),
    miningSpread,
    setupScore: score,
    missing: setup.warnings,
    coinsPerHour: estimateCoinsPerHour({ miningFortune, gemstoneFortune, miningSpeed, pristine, gemstoneSpread: miningSpread }, bazaar, "jade"),
    confidence: setup.decodedItemCount > 40 ? "medium" : "low",
    disclaimer: "Estimated values are conservative first-pass math. They do not include every perk, accessory, mayor, event, temporary buff, or exact item attribute.",
  };
}

function estimateCoinsPerHour(stats, bazaar, methodKey = "jade") {
  const method = PROFIT_METHODS[methodKey] || PROFIT_METHODS.jade;
  const blocksPerMinute = estimateBlocksPerMinute(stats.miningSpeed, method.strength, method.routeCap) * method.uptime;

  if (method.type === "gemstone") {
    const roughPrice = productSellPrice(bazaar, method.roughId) || productSellPrice(bazaar, method.flawedId) / 80 || productSellPrice(bazaar, method.flawlessId) / 6400;
    const flawedPrice = productSellPrice(bazaar, method.flawedId) || productSellPrice(bazaar, method.flawlessId) / 80 || roughPrice * 80;
    const fortuneMultiplier = 1 + ((stats.miningFortune || 0) + (stats.gemstoneFortune || 0)) / 100;
    const spreadMultiplier = 1 + (stats.gemstoneSpread || 0) / 100;
    const pristineChance = clamp((stats.pristine || 0) / 100, 0, 1);
    const coinsPerBlock =
      method.baseDrops *
      fortuneMultiplier *
      spreadMultiplier *
      ((1 - pristineChance) * roughPrice + pristineChance * flawedPrice);
    return Math.round(blocksPerMinute * 60 * coinsPerBlock);
  }

  const productPrice = productSellPrice(bazaar, method.productId);
  const fortuneMultiplier = 1 + (stats.miningFortune || 0) / 100;
  const spreadMultiplier = 1 + (stats.miningSpread || 0) / 100;
  const coinsPerBlock = method.baseDrops * fortuneMultiplier * spreadMultiplier * (productPrice / method.unitsPerProduct);
  return Math.round(blocksPerMinute * 60 * coinsPerBlock);
}

function productSellPrice(bazaar, productId) {
  return bazaar.products.find((product) => product.id === productId)?.sellPrice || 0;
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

function parseBazaar(products) {
  return {
    products: BAZAAR_PRODUCTS.map(([id, label]) => {
      const product = products[id] || {};
      return {
        id,
        label,
        buyPrice: Math.round(product.quick_status?.buyPrice || product.buy_summary?.[0]?.pricePerUnit || 0),
        sellPrice: Math.round(product.quick_status?.sellPrice || product.sell_summary?.[0]?.pricePerUnit || 0),
        volume: Math.round(product.quick_status?.buyVolume || product.quick_status?.sellVolume || 0),
      };
    }).filter((product) => product.buyPrice || product.sellPrice || product.volume),
  };
}

function buildWarnings({ tool, armor, equipment, pet, allGemstones }) {
  const warnings = [];
  const armorText = armor.map((item) => item.name).join(" ");
  const perfectTopaz = allGemstones.some((gem) => gem.quality === "PERFECT" && gem.type === "TOPAZ");

  if (!tool) warnings.push("No mining drill, gauntlet, or pickaxe was detected from exposed inventory API data.");
  if (!/Divan/i.test(armorText)) warnings.push("Upgrade path: Divan armor was not detected, so late-game fortune and pristine may be lower.");
  if (!pet || !/Scatha|Bal/i.test(pet.type || pet.name || "")) warnings.push("Upgrade path: Scatha or Bal pet was not detected for mining-specific bonuses.");
  if (!perfectTopaz) warnings.push("Upgrade path: Perfect Topaz gemstones were not detected, so pristine may be lower.");
  if (equipment.length < 4) warnings.push("Data check: full mining equipment was not detected, or equipment API data is incomplete.");

  return warnings;
}

function buildNotes(items) {
  const notes = [];
  if (!nbt) {
    notes.push("Install dependencies before deployment so prismarine-nbt can decode inventory data.");
  }
  if (items.length === 0) {
    notes.push("No inventory items were decoded. The player may have inventory API disabled, or dependencies may not be installed.");
  }
  notes.push("Setup stats are estimated and prioritize big gear signals over exact SkyBlock stat math.");
  return notes;
}

function getContainerAvailability(member) {
  const containers = {
    inventory: member.inventory?.inv_contents || member.inv_contents,
    armor: member.inventory?.armor_contents || member.armor_contents,
    equipment: member.inventory?.equipment_contents || member.equipment_contents,
    wardrobe: member.inventory?.wardrobe_contents || member.wardrobe_contents,
    enderChest: member.inventory?.ender_chest_contents || member.ender_chest_contents,
  };

  return Object.fromEntries(Object.entries(containers).map(([name, container]) => [name, Boolean(container?.data)]));
}

function isMiningItem(item) {
  const text = `${item.name} ${item.skyblockId} ${item.lore.join(" ")}`;
  return /drill|gauntlet|pickaxe|divan|sorrow|mineral|glacite|goblin|titanium|mithril|amber|jade|topaz|ruby|mining|scatha|bal|equipment/i.test(text);
}

function isTool(item) {
  const text = `${item.name} ${item.skyblockId}`;
  return /drill|gauntlet|pickaxe/i.test(text);
}

function isArmor(item) {
  const text = `${item.name} ${item.source} ${item.lore.join(" ")}`;
  return item.source === "Armor" || /helmet|chestplate|leggings|boots|armor/i.test(text);
}

function scoreTool(item) {
  const text = `${item.name} ${item.skyblockId}`;
  if (/DIVAN|Divan/i.test(text)) return 100;
  if (/655/.test(text)) return 90;
  if (/GAUNTLET|Gauntlet/i.test(text)) return 75;
  if (/DRILL|Drill/i.test(text)) return 60;
  return 20;
}

function scorePet(pet) {
  const text = `${pet.type} ${pet.tier}`.toUpperCase();
  if (text.includes("SCATHA")) return 100;
  if (text.includes("BAL")) return 90;
  if (text.includes("MITHRIL_GOLEM")) return 65;
  return pet.active ? 40 : 10;
}

function pickBest(values, scorer) {
  return [...values].sort((a, b) => scorer(b) - scorer(a))[0] || null;
}

function summarizeItem(item) {
  if (!item) return null;
  return {
    name: item.name,
    id: item.skyblockId,
    source: item.source,
    rarity: item.rarity,
    reforge: item.reforge,
    gemstones: item.gemstones,
    enchants: item.enchants,
    drillParts: item.drillParts,
    divanSlots: item.divanSlots,
  };
}

function parseGemstones(gems, lore) {
  const entries = [];
  for (const [key, value] of Object.entries(gems || {})) {
    if (typeof value === "string") {
      entries.push({ slot: key, type: key.split("_")[0], quality: value.toUpperCase() });
    }
  }
  const loreText = lore.join(" ").toUpperCase();
  for (const quality of ["PERFECT", "FLAWLESS", "FINE", "FLAWED", "ROUGH"]) {
    for (const type of ["JADE", "AMBER", "TOPAZ", "RUBY", "SAPPHIRE", "AMETHYST", "JASPER"]) {
      const match = loreText.match(new RegExp(`${quality}\\s+${type}|${type}\\s+${quality}`, "g"));
      for (let index = 0; index < (match?.length || 0); index += 1) {
        entries.push({ slot: "Lore", type, quality });
      }
    }
  }
  return entries;
}

function summarizeGemstones(gemstones) {
  return {
    total: gemstones.length,
    perfect: gemstones.filter((gem) => gem.quality === "PERFECT").length,
    flawless: gemstones.filter((gem) => gem.quality === "FLAWLESS").length,
    fine: gemstones.filter((gem) => gem.quality === "FINE").length,
    topaz: gemstones.filter((gem) => gem.type === "TOPAZ").length,
    byType: summarizeList(gemstones.map((gem) => titleCase(gem.type))),
  };
}

function parseDrillParts(extra) {
  return [extra.drill_part_upgrade_module, extra.drill_part_fuel_tank, extra.drill_part_engine]
    .filter(Boolean)
    .map(readableId);
}

function parseDivanSlots(extra, lore) {
  const slots = [];
  const text = `${Object.keys(extra.gems || {}).join(" ")} ${lore.join(" ")}`.toUpperCase();
  for (const slot of ["JADE", "AMBER", "TOPAZ", "SAPPHIRE", "AMETHYST", "RUBY"]) {
    if (text.includes(slot)) slots.push(slot);
  }
  return slots;
}

function summarizeDivanSlots(armor) {
  const slots = armor.flatMap((item) => item.divanSlots || []);
  return summarizeList(slots);
}

function summarizeList(values) {
  return values.reduce((summary, value) => {
    if (!value) return summary;
    const key = readableId(value);
    summary[key] = (summary[key] || 0) + 1;
    return summary;
  }, {});
}

function detectRarity(lore) {
  const text = lore.join(" ").toUpperCase();
  return ["VERY SPECIAL", "SPECIAL", "MYTHIC", "LEGENDARY", "EPIC", "RARE", "UNCOMMON", "COMMON"].find((rarity) =>
    text.includes(rarity),
  ) || "";
}

function detectReforge(name) {
  return name.split(" ")[0] || "";
}

function getNumber(source, paths, fallback = 0) {
  return getOptionalNumber(source, paths, fallback) ?? fallback;
}

function getOptionalNumber(source, paths, fallback = null) {
  for (const path of paths) {
    let current = source;
    for (const key of path) current = current?.[key];
    if (Number.isFinite(Number(current))) return Number(current);
  }
  return fallback;
}

function levelFromTable(xp, table, cap) {
  let remaining = xp;
  let level = 0;
  for (const required of table) {
    if (remaining < required) break;
    remaining -= required;
    level += 1;
  }
  return Math.min(level, cap);
}

function cleanText(value) {
  return String(value || "")
    .replace(/\u00A7./g, "")
    .replace(/[^\x20-\x7E]/g, "")
    .trim();
}

function readableId(value) {
  return titleCase(String(value || "").replace(/_/g, " ").toLowerCase());
}

function titleCase(value) {
  return String(value || "").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

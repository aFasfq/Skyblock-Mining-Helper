const HYPIXEL_PROFILES_URL = "https://api.hypixel.net/v2/skyblock/profiles";

module.exports = async function handler(request, response) {
  const uuid = request.query?.uuid;
  const apiKey = process.env.HYPIXEL_API_KEY;

  if (!apiKey || apiKey === "replace-with-your-hypixel-api-key") {
    response.status(500).json({
      success: false,
      cause: "Server is not configured with a valid HYPIXEL_API_KEY",
    });
    return;
  }

  if (!uuid) {
    response.status(400).json({
      success: false,
      cause: "Missing player UUID",
    });
    return;
  }

  try {
    const hypixelResponse = await fetch(`${HYPIXEL_PROFILES_URL}?uuid=${encodeURIComponent(uuid)}`, {
      headers: {
        "API-Key": apiKey,
      },
    });
    
    if (!hypixelResponse.ok) {
      if (hypixelResponse.status === 403) {
        return response.status(403).json({
          success: false,
          cause: "Invalid Hypixel API key",
        });
      }
    }
    
    const data = await hypixelResponse.json().catch(() => ({
      success: false,
      cause: "Invalid response from Hypixel API"
    }));
    
    response.status(hypixelResponse.status).json(data);
  } catch (error) {
    response.status(502).json({
      success: false,
      cause: "Could not reach Hypixel API",
    });
  }
};

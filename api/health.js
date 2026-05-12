module.exports = function handler(request, response) {
  response.status(200).json({
    success: true,
    service: "MinePulse API",
    hasServerKey: Boolean(process.env.HYPIXEL_API_KEY),
    checkedAt: new Date().toISOString(),
  });
};

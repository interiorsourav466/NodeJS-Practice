const { nanoid } = require("nanoid");
const URL = require("../model/urlModels");
async function handleGenerateNewShortURL(req, res) {
  const body = req.body;

  if (!body.url) {
    return res.status(400).json({
      error: "url is required",
    });
  }

  const shortId = nanoid(8);

  await URL.create({
    shortId: shortId,

    redirectURL: body.url,

    visitHistory: [],
  });

  const allUrls = await URL.find({});

  return res.render("home", {
    id: shortId,
    urls: allUrls,
  });
}
async function shortIdUpdate(req, res) {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    {
      shortId: shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
  );

  if (!entry) {
    return res.status(404).json({
      msg: "Short URL not found",
    });
  }

  return res.redirect(entry.redirectURL);
}
async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({ shortId });
  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}
module.exports = {
  handleGenerateNewShortURL,
  shortIdUpdate,
  handleGetAnalytics,
};

const express = require("express");

const {
  handleGenerateNewShortURL,
  shortIdUpdate,
  handleGetAnalytics,
} = require("../controller/urlController");
const router = express.Router();

router.post("/", handleGenerateNewShortURL);
router.get("/analytics/:shortId", handleGetAnalytics);
router.get("/:shortId", shortIdUpdate);
module.exports = router;

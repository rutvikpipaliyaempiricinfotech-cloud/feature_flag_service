const { getFlag } = require("../../flags");

function getCheckoutBanner() {
  return getFlag("promo_banner_v3", true)
    ? { message: "Free shipping this week", placement: "checkout" }
    : null;
}

module.exports = { getCheckoutBanner };

const { getFlag } = require("../../flags");

function getPromoHint() {
  return getFlag("promo_banner_v3", false)
    ? "See this week's featured offers"
    : null;
}

module.exports = { getPromoHint };

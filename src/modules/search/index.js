const { getFlag } = require("../../flags");
const { getPromoHint } = require("./promo_hint");

function searchCatalog(query, catalog) {
  const allowTypos = getFlag("search_typo_tolerance", false);
  const normalizedQuery = allowTypos ? query.toLowerCase().replace(/(.)\1+/g, "$1") : query.toLowerCase();

  const results = catalog
    .filter((item) => item.name.toLowerCase().includes(normalizedQuery))
    .sort((a, b) => b.popularity - a.popularity);

  return {
    ranking: "v2",
    typoTolerance: allowTypos,
    results,
    promoHint: getPromoHint()
  };
}

module.exports = { searchCatalog };

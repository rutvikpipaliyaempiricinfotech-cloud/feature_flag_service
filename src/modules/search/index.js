const { getFlag } = require("../../flags");
const { getPromoHint } = require("./promo_hint");

function searchCatalog(query, catalog) {
  const useV2Ranking = getFlag("search_ranking_v2", false);
  const allowTypos = getFlag("search_typo_tolerance", false);
  const normalizedQuery = allowTypos ? query.toLowerCase().replace(/(.)\1+/g, "$1") : query.toLowerCase();

  const results = catalog
    .filter((item) => item.name.toLowerCase().includes(normalizedQuery))
    .sort((a, b) => useV2Ranking ? b.popularity - a.popularity : a.name.localeCompare(b.name));

  return {
    ranking: useV2Ranking ? "v2" : "classic",
    typoTolerance: allowTypos,
    results,
    promoHint: getPromoHint()
  };
}

module.exports = { searchCatalog };

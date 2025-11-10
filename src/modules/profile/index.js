const { getFlag } = require("../../flags");

function buildProfile(customer) {
  const recommendationsV2 = getFlag("recommendations_v2", false);
  const bulkExport = getFlag("bulk_export_beta", false);
  const darkMode = getFlag("dark_mode_experiment", false);

  return {
    heading: `${customer.firstName}'s profile`,
    recommendations: recommendationsV2 ? "personalized-v2" : "popular-items",
    actions: bulkExport ? ["export-csv"] : [],
    theme: darkMode ? "dark" : "light"
  };
}

module.exports = { buildProfile };

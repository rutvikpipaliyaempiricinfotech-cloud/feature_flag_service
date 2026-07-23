const { getFlag } = require("../../flags");
const { getCheckoutBanner } = require("./banner");

function buildCheckout(cart) {
  const expressPay = getFlag("express_pay", false);
  const primaryProviderOffline = getFlag("payments_provider_kill_switch", false);
  const retryCircuitOpen = getFlag("checkout_circuit_breaker", false);

  return {
    customerId: cart.customerId,
    itemCount: cart.items.length,
    page: "redesigned",
    expressPay: expressPay ? { visible: true, label: "Express pay" } : { visible: false },
    processor: primaryProviderOffline ? "fallback" : "primary",
    retryPolicy: retryCircuitOpen ? "circuit-open" : "retry",
    banner: getCheckoutBanner()
  };
}

module.exports = { buildCheckout };

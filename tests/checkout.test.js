jest.mock("../src/flags", () => ({ getFlag: jest.fn() }));

const { getFlag } = require("../src/flags");
const { buildCheckout } = require("../src/modules/checkout");

const cart = { customerId: "customer-1", items: [{ sku: "mug", price: 18 }] };

function setFlags(values) {
  getFlag.mockImplementation((key, fallback) => key in values ? values[key] : fallback);
}

test("builds the redesigned checkout with express pay", () => {
  setFlags({ new_checkout_flow: true, express_pay: true });

  const checkout = buildCheckout(cart);

  expect(checkout.page).toBe("redesigned");
  expect(checkout.expressPay).toEqual({ visible: true, label: "Express pay" });
});

test("builds the classic checkout without express pay", () => {
  setFlags({ new_checkout_flow: false, express_pay: false });

  const checkout = buildCheckout(cart);

  expect(checkout.page).toBe("classic");
  expect(checkout.expressPay).toEqual({ visible: false });
});

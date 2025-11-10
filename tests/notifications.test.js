jest.mock("../src/flags", () => ({
  getFlag: jest.fn((_key, fallback) => fallback)
}));

const { planNotifications } = require("../src/modules/notifications");

test("plans immediate notification delivery by default", () => {
  const message = { id: "shipment", address: "customer@example.com" };

  expect(planNotifications([message])).toEqual({
    mode: "immediate",
    deliveries: [[message]]
  });
});

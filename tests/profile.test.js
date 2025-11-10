jest.mock("../src/flags", () => ({
  getFlag: jest.fn((_key, fallback) => fallback)
}));

const { buildProfile } = require("../src/modules/profile");

test("builds the default profile experience", () => {
  expect(buildProfile({ firstName: "Avery" })).toEqual({
    heading: "Avery's profile",
    recommendations: "popular-items",
    actions: [],
    theme: "light"
  });
});

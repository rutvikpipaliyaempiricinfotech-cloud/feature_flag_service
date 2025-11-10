jest.mock("../src/flags", () => ({ getFlag: jest.fn() }));

const { getFlag } = require("../src/flags");
const { searchCatalog } = require("../src/modules/search");

test("uses v2 ranking with typo tolerance", () => {
  getFlag.mockImplementation((key, fallback) => ({
    search_ranking_v2: true,
    search_typo_tolerance: true
  })[key] ?? fallback);

  const catalog = [
    { name: "Mug rack", popularity: 40 },
    { name: "Mug set", popularity: 90 }
  ];
  const search = searchCatalog("mmug", catalog);

  expect(search.ranking).toBe("v2");
  expect(search.typoTolerance).toBe(true);
  expect(search.results.map((item) => item.name)).toEqual(["Mug set", "Mug rack"]);
});

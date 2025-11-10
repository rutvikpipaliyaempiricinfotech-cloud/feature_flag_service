const http = require("node:http");
const { buildCheckout } = require("./modules/checkout");
const { searchCatalog } = require("./modules/search");
const { planNotifications } = require("./modules/notifications");
const { buildProfile } = require("./modules/profile");

const catalog = [
  { id: "coffee-mug", name: "Coffee Mug", popularity: 92 },
  { id: "travel-mug", name: "Travel Mug", popularity: 75 },
  { id: "coffee-grinder", name: "Coffee Grinder", popularity: 88 }
];

const routes = {
  "/checkout": () => buildCheckout({ items: [{ sku: "coffee-mug", price: 18 }], customerId: "guest" }),
  "/search": (url) => searchCatalog(url.searchParams.get("q") || "mug", catalog),
  "/notifications": () => planNotifications([{ id: "order-shipped", address: "customer@example.com" }]),
  "/profile": () => buildProfile({ id: "customer-42", firstName: "Avery" }),
  "/health": () => ({ status: "ok" })
};

function requestHandler(request, response) {
  const url = new URL(request.url, "http://localhost");
  const route = routes[url.pathname];

  if (!route || request.method !== "GET") {
    response.writeHead(404, { "content-type": "application/json" });
    response.end(JSON.stringify({ error: "not_found" }));
    return;
  }

  response.writeHead(200, { "content-type": "application/json" });
  response.end(JSON.stringify(route(url)));
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  http.createServer(requestHandler).listen(port, () => {
    process.stdout.write(`feature flag service listening on ${port}\n`);
  });
}

module.exports = { requestHandler };

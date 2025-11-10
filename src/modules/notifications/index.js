const { getFlag } = require("../../flags");

function planNotifications(notifications) {
  const useDigest = getFlag("notifications_digest", false);

  return useDigest
    ? { mode: "daily-digest", deliveries: [notifications] }
    : { mode: "immediate", deliveries: notifications.map((notification) => [notification]) };
}

module.exports = { planNotifications };

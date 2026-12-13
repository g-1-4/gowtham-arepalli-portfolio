export function formatTime(timeZone, hour12 = true) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12,
  }).format(new Date());
}

export function getGMTOffset(timeZone) {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "shortOffset",
  }).format(new Date());

  return formatted.match(/GMT[+-]\d{1,2}(:\d{2})?/)[0];
}

export function getDifference(userTZ, visitorTZ) {
  const now = new Date();

  const user = new Date(now.toLocaleString("en-US", { timeZone: userTZ }));

  const visitor = new Date(
    now.toLocaleString("en-US", { timeZone: visitorTZ }),
  );

  const diff = (user - visitor) / 60000;

  const abs = Math.abs(diff);

  const hrs = Math.floor(abs / 60);
  const mins = abs % 60;

  if (diff > 0) return `${hrs}h ${mins}m ahead of you`;

  if (diff < 0) return `${hrs}h ${mins}m behind you`;

  return "Same timezone";
}

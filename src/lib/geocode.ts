const cache: Record<string, string> = {};
const queue: { lat: number; lng: number; key: string; resolve: (v: string) => void }[] = [];
let running = false;

async function processQueue() {
  if (running || queue.length === 0) return;
  running = true;
  while (queue.length > 0) {
    const { lat, lng, key, resolve } = queue.shift()!;
    if (cache[key]) { resolve(cache[key]); continue; }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&zoom=16&addressdetails=1`,
        { headers: { "Accept-Language": "en" } }
      );
      const data = await res.json();
      let place = "\u2014";
      if (data.address) {
        const a = data.address;
        const area =
          a.road ||
          a.neighbourhood ||
          a.suburb ||
          a.city_district ||
          a.hamlet ||
          a.village ||
          null;
        const city =
          a.city ||
          a.town ||
          a.state_district ||
          a.county ||
          a.state ||
          null;

        if (area && city) {
          place = `${area}, ${city}`;
        } else if (area) {
          place = area;
        } else if (city) {
          place = city;
        } else if (data.display_name) {
          place = data.display_name.split(",").slice(0, 2).join(",").trim();
        }
      }
      cache[key] = place;
      resolve(place);
    } catch {
      resolve("\u2014");
    }
    // Nominatim rate limit: 1 req/sec
    if (queue.length > 0) await new Promise((r) => setTimeout(r, 1100));
  }
  running = false;
}

export function reverseGeocode(lat: number, lng: number): Promise<string> {
  const key = `${lat.toFixed(3)},${lng.toFixed(3)}`;
  if (cache[key]) return Promise.resolve(cache[key]);
  return new Promise((resolve) => {
    queue.push({ lat, lng, key, resolve });
    processQueue();
  });
}

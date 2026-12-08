// /public/services/pilot-photos.js
// Saison-uebergreifende Pilotenfotos aus der vorberechneten pilot-photos.json
// ({ "<userId>": "9604/profile/xxx.jpg" }). Wird vom Tageslauf gepflegt und dient
// als Foto-Fallback nach User-ID — vor allem fuer Altsaisons, deren Flugdateien
// noch kein user.image enthalten. Kein Live-WeGlide-Call.

let _photosPromise = null;

export function loadPilotPhotos() {
  if (!_photosPromise) {
    _photosPromise = fetch('./data/pilot-photos.json', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : {}))
      .then(d => (d && typeof d === 'object' ? d : {}))
      .catch(() => ({}));
  }
  return _photosPromise;
}

// Liefert den ROHEN Bildwert (Pfad oder URL) fuer eine User-ID, oder null.
// Den finalen URL-Aufbau (weglidefiles.b-cdn.net-Prefix) macht die jeweilige
// Komponente wie bisher.
export async function getPilotPhoto(userId) {
  if (userId == null) return null;
  const map = await loadPilotPhotos();
  return map[String(userId)] || null;
}

// api/proxy.js — STILLGELEGT
// ---------------------------------------------------------------------------
// Die Website holt WeGlide-Daten NICHT mehr live. Alle Zahlen kommen aus den
// vorberechneten JSON-Dateien in /public/data, die 1x/Tag vom GitHub-Actions-
// Job (daily-snapshot.yml) mit persoenlichem WeGlide-API-Key (X-API-Key)
// erzeugt werden.
//
// Dieser oeffentliche Proxy wurde absichtlich deaktiviert:
//  * WeGlide limitiert auf 60 Anfragen/Tag pro Account — ein offener Proxy
//    wuerde dieses Budget fuer jeden Besucher angreifbar machen.
//  * Der API-Key darf niemals in einen oeffentlich erreichbaren Endpunkt.
//
// Er antwortet daher bewusst mit 410 Gone.
// ---------------------------------------------------------------------------
export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    return res.status(410).json({
        error: 'gone',
        message: 'Dieser Proxy ist deaktiviert. Die Website liest nur noch vorberechnete '
               + 'JSON-Dateien aus /data. WeGlide-Abrufe laufen 1x/Tag serverseitig '
               + 'ueber den GitHub-Actions-Job mit persoenlichem API-Key.'
    });
}

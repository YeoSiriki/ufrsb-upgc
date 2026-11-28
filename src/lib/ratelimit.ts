// Limitation simple en mémoire (par instance). Pour plusieurs instances, utiliser un stockage partagé (Redis).
const seaux = new Map<string, number[]>();
export function limiter(cle: string, max = 5, fenetreMs = 10 * 60 * 1000) {
  const now = Date.now();
  const t = (seaux.get(cle) || []).filter((x) => now - x < fenetreMs);
  if (t.length >= max) return false;
  t.push(now);
  seaux.set(cle, t);
  return true;
}
// Empreinte non réversible et éphémère : l'adresse IP n'est jamais stockée.
export function cleClient(req: Request) {
  return (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
}

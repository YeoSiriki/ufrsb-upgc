// Les photos d'appareil (souvent 3 à 8 Mo) sont réduites avant l'envoi : 1600 px de côté, JPEG à 80 %,
// soit quelques centaines de Ko, adaptées aux connexions lentes. Les petites images partent telles quelles.
async function preparerImage(f: File): Promise<Blob> {
  if (f.size < 400_000 && ["image/jpeg", "image/png", "image/webp"].includes(f.type)) return f;
  try {
    const img = await createImageBitmap(f);
    const r = Math.min(1, 1600 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * r);
    canvas.height = Math.round(img.height * r);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return (await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.8))) ?? f;
  } catch {
    return f; // format que le navigateur ne sait pas lire : le serveur indiquera s'il est accepté
  }
}

// Envoie un fichier (image réduite au besoin) et renvoie son adresse, ou un message d'erreur.
export async function televerser(f: File): Promise<{ url: string } | { erreur: string }> {
  const fd = new FormData();
  fd.append("fichier", f.type.startsWith("image/") ? await preparerImage(f) : f, f.name);
  const r = await fetch("/api/admin/upload", { method: "POST", body: fd }).catch(() => null);
  const j = await r?.json().catch(() => ({}));
  return r?.ok && j?.url ? { url: j.url } : { erreur: `${f.name} : ${j?.erreur || "échec de l'envoi"}` };
}

import { exigerLecture } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { marquerMessage, purgerMessagesAnciens, supprimerMessage } from "@/lib/admin/divers";
import { Carte, Titre } from "@/components/admin/ui";
import { formatDate } from "@/lib/utils";

export default async function Messages() {
  await exigerLecture("messages");
  await purgerMessagesAnciens();
  const m = await prisma.messageContact.findMany({ orderBy: { createdAt: "desc" }, take: 300 });
  return (
    <div className="max-w-4xl">
      <Titre>Messages reçus</Titre>
      <p className="mb-4 text-sm text-slate-600">Les messages de plus de 12 mois sont supprimés automatiquement (conservation limitée).</p>
      <div className="space-y-3">
        {m.map((x) => (
          <Carte key={x.id} className={x.lu ? "opacity-75" : "ring-2 ring-bleu/30"}>
            <div className="flex flex-wrap justify-between gap-2"><p className="font-bold">{x.sujet}</p><p className="text-xs text-slate-500">{formatDate(x.createdAt, true)}</p></div>
            <p className="text-sm text-slate-600">{x.nom} — <a href={`mailto:${x.email}`} className="underline">{x.email}</a></p>
            <p className="mt-2 whitespace-pre-line">{x.message}</p>
            <div className="mt-3 flex gap-2">
              <form action={marquerMessage.bind(null, x.id, !x.lu)}><button className="rounded border border-slate-300 px-3 py-1 text-sm">{x.lu ? "Marquer non lu" : "Marquer comme lu"}</button></form>
              <form action={supprimerMessage.bind(null, x.id)}><button className="rounded border border-rouge px-3 py-1 text-sm text-rouge">Supprimer</button></form>
            </div>
          </Carte>
        ))}
        {m.length === 0 && <p className="text-slate-500">Aucun message.</p>}
      </div>
    </div>
  );
}

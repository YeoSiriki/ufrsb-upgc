import { exigerLecture } from "@/lib/auth";
import { importerCentres } from "@/lib/admin/centres";
import { FormulaireImport } from "@/components/admin/FormulaireImport";
import { Bouton, Carte, Titre } from "@/components/admin/ui";

export default async function Import() {
  await exigerLecture("centres");
  return (
    <div className="max-w-3xl">
      <Titre actions={<Bouton href="/admin/centres" variante="gris">← Retour</Bouton>}>Importer des centres (CSV ou Excel)</Titre>
      <Carte className="space-y-4">
        <p className="text-sm">Colonnes reconnues : <code>nom, type, district, region, departement, ville, adresse, telephone, email, latitude, longitude, horaires, services, cout, source, notes</code>. Séparez plusieurs services par un point-virgule. Les noms de régions sont reconnus sans tenir compte des accents ; le district est déduit de la région s'il est absent.</p>
        <p className="text-sm rounded-lg bg-amber-50 border border-amber-300 p-3">Les centres importés sont <strong>toujours enregistrés « À vérifier » et non publiés</strong>. Un centre déjà présent (même ville et même nom, abréviations comprises : « HG » = « Hôpital général », « CHR », « CSU »…) est mis à jour au lieu d'être créé une seconde fois, et repasse « À vérifier ». Lancez d'abord une simulation : elle indique combien de centres seraient créés et combien seraient mis à jour.</p>
        <p><a href="/modele-import-centres.csv" className="text-bleu underline font-semibold" download>Télécharger le modèle CSV</a></p>
        <FormulaireImport action={importerCentres} />
      </Carte>
    </div>
  );
}

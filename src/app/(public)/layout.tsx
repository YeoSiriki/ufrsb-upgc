import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LecteurMusique } from "@/components/LecteurMusique";
import { MesureAudience } from "@/components/MesureAudience";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
      <LecteurMusique />
      <MesureAudience />
    </>
  );
}

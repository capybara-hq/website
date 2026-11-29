import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero, Workspace } from "@/components/Hero";
import { IconSprite } from "@/components/icons";
import { Contact, Deploy, Features, Overview, Plugins } from "@/components/Sections";
import { SiteProvider } from "@/components/site";

export default function Home() {
  return (
    <SiteProvider>
      <IconSprite />
      <Header />
      <main>
        <Hero />
        <Workspace />
        <Features />
        <Overview />
        <Plugins />
        <Deploy />
        <Contact />
      </main>
      <Footer />
    </SiteProvider>
  );
}

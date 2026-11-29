import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { IconSprite } from "@/components/icons";
import { Contact, Deploy, Features, Overview, Plugins, Workflows } from "@/components/Sections";
import { SiteProvider } from "@/components/site";

export default function Home() {
  return (
    <SiteProvider>
      <IconSprite />
      <Header />
      <main>
        <Hero />
        <Workflows />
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

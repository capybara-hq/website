import { Downloads } from "@/components/Downloads";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero, Tour, Devices } from "@/components/Hero";
import { IconSprite } from "@/components/icons";
import { Plugins } from "@/components/Plugins";
import { SelfHost } from "@/components/SelfHost";
import { SiteProvider } from "@/components/site";

export default function Home() {
  return (
    <SiteProvider>
      <IconSprite />
      <Header />
      <main>
        <Hero />
        <Tour />
        <Devices />
        <Plugins />
        <Downloads />
        <SelfHost />
      </main>
      <Footer />
    </SiteProvider>
  );
}

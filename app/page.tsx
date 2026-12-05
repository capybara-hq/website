import { Architecture } from "@/components/Architecture";
import { Demo } from "@/components/demo/Demo";
import { Downloads } from "@/components/Downloads";
import { Execution } from "@/components/Execution";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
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
        <Demo />
        <Highlights />
        <Architecture />
        <Execution />
        <Plugins />
        <Downloads />
        <SelfHost />
      </main>
      <Footer />
    </SiteProvider>
  );
}

import { EpSymbol } from "@/components/EpSymbol";
import { Spine } from "@/components/Spine";
import { Nav } from "@/components/Nav";
import { ContatoDrawer } from "@/components/ContatoDrawer";
import { ScrollEngine } from "@/components/ScrollEngine";
import { Hero } from "@/components/sections/Hero";
import { Posicionamento } from "@/components/sections/Posicionamento";
import { Capacidades } from "@/components/sections/Capacidades";
import { Ecossistema } from "@/components/sections/Ecossistema";
import { ComoTrabalhamos } from "@/components/sections/ComoTrabalhamos";
import { Manifesto } from "@/components/sections/Manifesto";
import { Possibilidades } from "@/components/sections/Possibilidades";
import { Sobre } from "@/components/sections/Sobre";
import { Cta } from "@/components/sections/Cta";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <EpSymbol />
      <Spine />
      <Nav />
      <main id="top">
        <Hero />
        <Posicionamento />
        <Capacidades />
        <Ecossistema />
        <ComoTrabalhamos />
        <Manifesto />
        <Possibilidades />
        <Sobre />
        <Cta />
      </main>
      <Footer />
      <ContatoDrawer />
      {/* por último: os elementos das seções já existem quando o motor inicia */}
      <ScrollEngine />
    </>
  );
}

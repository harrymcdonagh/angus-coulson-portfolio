import SiteNav from "./components/SiteNav";
import Hero from "./components/Hero";
import LogoBand from "./components/LogoBand";
import ShowBlocks from "./components/ShowBlocks";
import Writing from "./components/Writing";
import RadioPlayer from "./components/RadioPlayer";
import Experience from "./components/Experience";
import ContactFooter from "./components/ContactFooter";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <LogoBand />
        <ShowBlocks />
        <Writing />
        <RadioPlayer />
        <Experience />
      </main>
      <ContactFooter />
    </>
  );
}

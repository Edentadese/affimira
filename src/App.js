import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import MeetAga from "./sections/MeetAga";
import FeatureBlocks from "./sections/FeatureBlocks";
import NotAI from "./sections/NotAI";
import Published from "./sections/Published";
import Reviews from "./sections/Reviews";
import Pricing from "./sections/Pricing";
import DownloadCTA from "./sections/DownloadCTA";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MeetAga />
        <FeatureBlocks />
        <NotAI />
        <Published />
        <Reviews />
        <Pricing />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  );
}

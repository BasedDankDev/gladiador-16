import Header from "@/components/Header";
import LaunchHero from "@/components/launch/LaunchHero";
import LaunchMarquee from "@/components/launch/LaunchMarquee";
import MatchdayStrip from "@/components/launch/MatchdayStrip";
import LaunchVersions from "@/components/launch/LaunchVersions";
import LaunchStory from "@/components/launch/LaunchStory";
import FeaturedGrid from "@/components/FeaturedGrid";
import DeliveryBanner from "@/components/DeliveryBanner";
import RelatedResources from "@/components/RelatedResources";
import StillInterested from "@/components/StillInterested";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <LaunchHero />
        <MatchdayStrip />
        <LaunchMarquee />
        <LaunchVersions />
        <LaunchStory />
        <LaunchMarquee />
        {/* Resto de la tienda */}
        <FeaturedGrid />
        <StillInterested />
        <DeliveryBanner />
        <RelatedResources />
      </main>
      <Footer />
    </>
  );
}



import FeaturedSection from "@/components/website/featuredNews/FeaturedSection";
import Navbar from "@/components/website/navbar/Navbar";
import Ticker from "@/components/website/ticker/Ticker";
import TopStories from "@/components/website/topStories/TopStories";


export default function Home() {
  return (
    <>


      <Ticker />
      <Navbar />
      <FeaturedSection />
      <TopStories />
    </>
  );
}

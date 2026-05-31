import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import RecommendationsSection from "../components/RecommendationsSection";
import MoviesSection from "../components/MoviesSection";
import WelcomeBanner from "../components/WelcomeBanner";

function Home() {
  return (
    <div>
      <Hero />

      <WelcomeBanner />
      
      <SearchBar />

      <RecommendationsSection />

      <MoviesSection />
    </div>
  );
}

export default Home;
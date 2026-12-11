import HeroSection from "../layout/homelayout/HeroSection";
import HowWorks from "../layout/homelayout/HowWorks";
import BrowseField from "../layout/homelayout/BrowseField";
import PopularCareer from "../layout/homelayout/PopularCareer";
import Decision from "../layout/homelayout/Decision";

const Home = () => {
  return (
    <main>
      <HeroSection />
      <HowWorks />
      <BrowseField />
      <PopularCareer />
      <Decision />
    </main>
  );
};

export default Home;

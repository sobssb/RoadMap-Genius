import HeroSection from "../layout/homelayout/HeroSection";
import HowWorks from "../layout/homelayout/HowWorks";
import BrowseField from "../layout/homelayout/BrowseField";
import PopularCareer from "../layout/homelayout/PopularCareer";
import Decision from "../layout/homelayout/Decision";
import FAQ from "../layout/homelayout/FAQ";
import ReadyPath from "../layout/homelayout/ReadyPath";

const Home = () => {
  return (
    <main>
      <HeroSection />
      <HowWorks />
      <BrowseField />
      <PopularCareer />
      <Decision />
      <FAQ />
      <ReadyPath />
    </main>
  );
};

export default Home;

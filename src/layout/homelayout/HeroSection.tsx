import image from "../../assets/1002536708_LE_upscale_ultra_size_of_changes_10_intensity_10_remove_background_general_clip_to_object_on.jpg";

const HeroSection = () => {
  return (
    <main className="px-3 mt-5 min-h-screen flex flex-col md:flex-row">
      <section className="w-full md:w-[50%]">
        <h1 className="text-6xl md:text-7xl font-bold max-w-200">
          Discover career paths with clear steps{" "}
          <span className="text-blue-800">not guesswork.</span>
        </h1>
        <p className="mt-3">
          Search any career and get a step-by-step roadmap: what to learn, which
          tools to use and what to do next. No experience needed.
        </p>

        <div className="font-bold text-[15px] flex flex-row gap-2.5 my-3">
          <button className="bg-blue-800 text-white rounded-3xl py-2 px-5">
            Search careers
          </button>

          <button className="border-2 border-blue-800 text-blue-800 rounded-3xl py-2 px-5">
            Explore careers
          </button>
        </div>
      </section>

      <section className="w-full md:w-[50%]">
        <img src={image} alt="hero image" />
      </section>
    </main>
  );
};

export default HeroSection;

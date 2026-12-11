import WorksSteps from "../../components/WorksSteps";


const HowWorks = () => {
  

  return (
    <article className="my-8 px-3 grid place-content-center w-full">
      <section className="text-center">
        <h2 className=" font-bold text-4xl">How it works</h2>
        <p>Four simple steps from curiosity to a plan</p>
      </section>

      <section className="flex gap-3 flex-wrap justify-start mt-3 items-start">
        
          <WorksSteps />

      </section>
    </article>
  );
};

export default HowWorks;

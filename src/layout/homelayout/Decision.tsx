type DecisionListType = string[];

const Decision = () => {
  const decisionList: DecisionListType = [
    "Information is scattered across many resources",
    "Most guides assume you already know the basics",
    "Steps are missing or in the wrong order",
    "Many people start late or pick the wrong path",
  ];

  return (
    <article className=" bg-blue-950 py-10 px-5 text-white w-[calc(100%-24px)] mx-auto rounded-3xl">
      <section className="">
        <h2 className=" font-bold text-4xl mt-5 mb-7">
          Why career decisions feel so hard
        </h2>
      </section>
      <section>
        <ul className="list-disc list-inside marker:text-blue-400 marker:text-[22px]">
          {decisionList.length > 0 &&
            decisionList.map((decision, index) => (
              <li key={index}>{decision}</li>
            ))}
        </ul>
      </section>
    </article>
  );
};

export default Decision;

import Button from "../../components/Button";

const ReadyPath = () => {
  return (
    <article className=" bg-blue-700 py-10 px-5 text-white w-[calc(100%-24px)] mx-auto rounded-3xl text-center relative overflow-hidden">
      <div className="relative z-2">
        <h2 className=" font-bold text-4xl mt-5 mb-1">
          Ready to find your Path?
        </h2>

        <p>Search any career and get your roadmap in seconds</p>

        <Button
          title="  Search a career"
          className="mt-5  text-black bg-white"
        />
      </div>

      <div className="w-35 h-35 absolute -top-6 -right-6 rounded-[50%] bg-blue-500 z-1"></div>
      <div className="w-35 h-35 absolute -bottom-6 -left-6 rounded-[50%] bg-blue-600 z-1"></div>
    </article>
  );
};

export default ReadyPath;

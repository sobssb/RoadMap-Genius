import { PopularCareerContent } from "../../content/PopularCareerContent";
import { Link, useNavigate } from "react-router";

const PopularCareer = () => {
  const careers = PopularCareerContent();
  const navigate = useNavigate()

  return (
    <article className="my-8 px-3 flex flex-col">
      <section className="text-center">
        <h2 className=" font-bold text-4xl">Popular career paths</h2>
        <p>Start with common careers and see what they involve.</p>
      </section>

      <section className="flex flex-wrap gap-3 my-5 items-start justify-start">
        {careers.length > 0 &&
          careers.map((career, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl p-5 w-full md:w-fit"
            >
              <div>{career.icon}</div>
              <h3>{career.title}</h3>
              <div>{career.field}</div>
              <p>{career.description}</p>
              <Link to={career.routeLink}>{career.link}</Link>
            </div>
          ))}
      </section>

      <button onClick={() => navigate("/explore")} className="mx-auto bg-gray-400 py-2 px-4 rounded-4xl text-blue-800 cursor-pointer">Explore more careers</button>
    </article>
  );
};

export default PopularCareer;

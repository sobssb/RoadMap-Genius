import { BrowseFieldContent } from "../../content/BrowseFieldContent";
import { type BrowseFieldType } from "../../content/BrowseFieldContent";
import { Link } from "react-router";

const BrowseField = () => {
  const fields: BrowseFieldType = BrowseFieldContent();
  return (
    <article className="my-8 px-3 relative z-5">
      <section className="text-center">
        <h2 className=" font-bold text-4xl">Browse by field</h2>
        <p>Five sectors, each with its own color</p>
      </section>

      <section className="flex flex-wrap gap-3 justify-start items-start w-full">
        {fields.length > 0 &&
          fields.map((field, index) => (
            <div
              key={index}
              className={`${field.backgroundColor} p-2 relative rounded-2xl overflow-hidden `}
            >
              <div className="mt-20 pr-15">
                <h3>{field.title}</h3>
                <p className="max-w-90 ">{field.description}</p>
                <Link to={field.routeLink}> {field.careerNO}</Link>
              </div>
              <div
                className={`${field.backgroundPosition} w-30 h-30 absolute -top-4 -right-4 rounded-[50%]`}
              ></div>
            </div>
          ))}
      </section>
    </article>
  );
};

export default BrowseField;

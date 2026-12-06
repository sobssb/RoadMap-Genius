import logo from "../assets/roadmap logo.png";
import { FooterLinkContent } from "../content/FooterLinkContent";
import { type FooterLinkType } from "../content/FooterLinkContent";
import { Link } from "react-router";

const Footer = () => {
  const footerNav: FooterLinkType = FooterLinkContent();

  const icons = [1, 2, 3, 4];
  return (
    <footer className="border-t-1 border-gray-300 mt-5 md:px-[5%] px-3 py-10">
      <article className="flex md:flex-row flex-col items-start md:justify-between md:gap-30">
        <section className="">
          <div className="flex flex-row gap-2">
            <img className="w-6" src={logo} alt="logo" />
            <p className="font-bold">RoadMap Genius</p>
          </div>

          <div>
            <h2 className="text-[20px] font-bold">
              Clear career paths. Step by step
            </h2>
            <p className="text-[15px] leading-5 max-w-90">
              Search any career and get a roadmap with the skills, tools and
              steps you need, even with no experience
            </p>
            <div className="flex flex-row gap-2 my-3">
              {icons?.map((icon, key) => (
                <div
                  key={key}
                  className="w-10 h-10 rounded-[50%] bg-green-800 grid place-content-center text-white"
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex gap-10 items-start flex-wrap ">
          {/* these are for quick link */}
          {footerNav.length > 0 &&
            footerNav.slice(0, 2).map((item, index) => (
              <div key={index}>
                <h2 className="text-[16px] font-bold min-w-25">{item.title}</h2>

                <div className={`flex flex-col `}>
                  {item.text?.map((link, index) => (
                    <Link to={link.routeLink} key={index}>
                      {link.link}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          {/* for the browse field */}
          {footerNav.slice(2)?.map((item, index) => (
            <div key={index}>
              <h2 className="text-[16px] font-bold">{item.title}</h2>

              <div className={`flex flex-wrap  gap-2 md:gap-0 md:flex-col`}>
                {item.text?.map((link, index) => (
                  <Link
                    className="border border-gray-400 py-1 px-2 rounded-3xl md:py-0 md:px-0 md:border-none md:rounded-none"
                    to={link.routeLink}
                    key={index}
                  >
                    {link.link}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      </article>

      <section className="border-t-1 border-gray-300 mt-5 pt-3 flex flex-col md:flex-row items-start justify-between w-full">
        <div className="md:order-0 order-3">
          &copy; {new Date().getFullYear()} RoadMap Genius. All rights reserved.
        </div>

        <div className="mb-3 md:mb-0">
          <p>Roadmaps are Ai-generated. Always verify local requirements.</p>
        </div>

        <div className="mb-3 md:mb-0 w-full md:w-fit">
          <button className="border py-1 px-3 rounded-3xl w-full md:w-fit">
            Back to top
          </button>
        </div>
      </section>
    </footer>
  );
};

export default Footer;

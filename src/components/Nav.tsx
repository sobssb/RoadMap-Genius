import { useRef } from "react";
import { useStoreActions, useStoreState } from "easy-peasy";
import { type Model } from "../store/EasyPeasy";
import NavLinks from "./NavLinks";
import logo from "../assets/roadmap logo.png";
import { NavLinkContent } from "../content/NavLinkContent";

import { useNavigate } from "react-router";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
// icons
import { RxHamburgerMenu } from "react-icons/rx";
import { FaTimes } from "react-icons/fa";
//////////////////////

// plug
gsap.registerPlugin(useGSAP);

const Nav = () => {
  const { linkNames } = NavLinkContent();

  const isClicked = useStoreState<Model, boolean>((state) => state.isClicked);
  const handleToggle = useStoreActions<Model>(
    (actions) => actions.handleToggle,
  );

  const navigate = useNavigate();

  // getting the nav call to action
  const filterNavLink = linkNames.find(
    (link) => link.linkName === linkNames[linkNames.length - 1].linkName,
  );

  const sidebarRef = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const el = sidebarRef.current!;
      const items = el.querySelectorAll("a, button");
      const origin = "calc(100% - 44px) 44px";

      gsap.set(el, {
        clipPath: `circle(0px at ${origin})`,
        visibility: "hidden",
      });

      tl.current = gsap
        .timeline({
          paused: true,
          onReverseComplete: () => gsap.set(el, { visibility: "hidden" }),
        })
        .to(el, {
          clipPath: `circle(150% at ${origin})`,
          duration: 0.3,
          ease: "power3.inOut",
        })
        .from(items, { y: 40, opacity: 0, stagger: 0.05, duration: 0.3 });
    },
    { scope: sidebarRef },
  );

  useGSAP(
    () => {
      if (!tl.current) return;
      if (isClicked) {
        gsap.set(sidebarRef.current, { visibility: "visible" });
        tl.current.play();
      } else if (tl.current.progress() > 0) {
        tl.current.reverse();
      }
    },
    { dependencies: [isClicked] },
  );

  useGSAP(() => {
    const mm = gsap.matchMedia();
    const defaults = { ease: "power3.out", clearProps: "opacity,transform" };

    // large screen
    mm.add("(min-width: 768px)", () => {
      gsap
        .timeline({ defaults })
        .from(".nav-bg", { opacity: 0, duration: 0.6 })
        .from(".nav-logo", { opacity: 0, y: -20, duration: 0.5 }, "-=0.2")
        .from(
          ".nav-desktop Link",
          { opacity: 0, y: -20, stagger: 0.1, duration: 0.5 },
          "-=0.2",
        )
        .from(".cta", { opacity: 0, y: -20, duratinon: 0.5 }, "-=0.2");
    });

    // small screen
    mm.add("(max-width: 768px)", () => {
      gsap
        .timeline({ defaults })
        .from(".nav-bg", { opacity: 0, duration: 0.6 })
        .from(".nav-logo", { opacity: 0, y: -20, duration: 0.5 }, "-=0.2")
        .from(
          ".nav-burger",
          { opacity: 0, scale: 0.6, duration: 0.5 },
          "-=0.2",
        );
    });
  });

  return (
    <nav ref={nav} className="sticky top-0 overflow-hidden  z-200">
      <section className="nav-bg bg-gray-200 py-1.5 px-3 mt-3 mx-3 rounded-3xl flex justify-between flex-col md:flex-row md:items-center relative z-100">
        <div className="grow flex justify-between items-center">
          <div className="grow w-10 nav-logo">
            <img
              className="w-8"
              src={logo}
              alt="logo image"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  left: 0,
                  behavior: "smooth",
                })
              }
            />
          </div>

          <div className="flex md:hidden md:grow nav-burger">
            {isClicked ? (
              <FaTimes
                onClick={handleToggle}
                className="cursor-pointer text-2xl"
              />
            ) : (
              <RxHamburgerMenu
                onClick={handleToggle}
                className="cursor-pointer text-2xl"
              />
            )}
          </div>
        </div>

        <div className="hidden grow md:flex flex-row  items-center justify-between gap-2 ">
          <NavLinks />
          <button
            className="cta bg-blue-800 text-white py-2 px-2 rounded-3xl cursor-pointer"
            onClick={() => navigate(filterNavLink?.routeLink ?? "/")}
          >
            {filterNavLink?.linkName}
          </button>
        </div>
      </section>

      {/* {isClicked && ( */}
      <section
        ref={sidebarRef}
        className="md:hidden fixed inset-0 bg-gray-950 text-white px-3 h-dvh pt-20 text-3xl z-50 invisible"
        onClick={handleToggle}
      >
        <NavLinks />

        {/* call to action */}
        <button
          className="md:bg-blue-800 md:py-2 md:px-2 rounded-3xl cursor-pointer mt-5 md:mt-0 md:text-white text-blue-800"
          onClick={() => navigate(filterNavLink?.routeLink ?? "/")}
        >
          {filterNavLink?.linkName}
        </button>
      </section>
      {/* )} */}
    </nav>
  );
};

export default Nav;

// import { useEffect } from "react";

type LinkType = {
  linkName: string;
  routeLink: string;
};

type NavContentType = LinkType[];

export const NavLinkContent = () => {
  const linkNames: NavContentType = [
    {
      linkName: "Home",
      routeLink: "/",
    },
    {
      linkName: "Explore",
      routeLink: "/explore",
    },
    {
      linkName: "Saved",
      routeLink: "/saved",
    },
    {
      linkName: "About",
      routeLink: "/about",
    },
    {
      linkName: "Contact",
      routeLink: "/contact",
    },
    {
      linkName: "Search a career",
      routeLink: "/career",
    },
  ];

  return { linkNames };
};

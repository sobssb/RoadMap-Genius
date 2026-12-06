type TextType = {
  link: string;
  routeLink: string;
};

export type FooterLinkItem = {
  title: string;
  text: TextType[];
};

export type FooterLinkType = FooterLinkItem[];

export const FooterLinkContent = (): FooterLinkType => {
  const footerNav: FooterLinkType = [
    {
      title: "QUICK LINKS",
      text: [
        { link: "Home", routeLink: "/" },
        { link: "Explore careers", routeLink: "/explore" },
        { link: "Search a career", routeLink: "/career" },
        { link: "Saved roadmaps", routeLink: "/saved" },
        { link: "About", routeLink: "/about" },
      ],
    },
    {
      title: "SUPPORT",
      text: [
        { link: "Contact & feedback", routeLink: "/contact" },
        { link: "Help & support", routeLink: "/help" },
        { link: "FAQ", routeLink: "/faq" },
        { link: "Privacy", routeLink: "/privacy" },
        { link: "Terms of use", routeLink: "/terms" },
      ],
    },
    {
      title: "BROWSE BY FIELD",
      text: [
        { link: "Technology", routeLink: "/technology" },
        { link: "Science & Health", routeLink: "/science" },
        { link: "Business", routeLink: "/business" },
        { link: "Creative", routeLink: "/creative" },
        { link: "Law & Education", routeLink: "/law" },
      ],
    },
  ];

  return footerNav;
};

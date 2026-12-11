type BrowseType = {
  title: string;
  description: string;
  routeLink: string;
  careerNO: string;
  backgroundColor: string;
  backgroundPosition: string;
};

export type BrowseFieldType = BrowseType[];

export const BrowseFieldContent = (): BrowseFieldType => {
  const fields: BrowseFieldType = [
    {
      title: "Technology",
      description: "Software, data, security and digital system.",
      routeLink: "/search",
      careerNO: "4 careers",
      backgroundColor: "bg-blue-800",
      backgroundPosition: "bg-blue-400",
    },
    {
      title: "Science & Health",
      description: "Caring for people, medicine and laboratory science.",
      routeLink: "/search",
      careerNO: "4 careers",
      backgroundColor: "bg-green-800",
      backgroundPosition: "bg-green-400",
    },
    {
      title: "Business",
      description: "Money, management, marketing and building companies.",
      routeLink: "/search",
      careerNO: "4 careers",
      backgroundColor: "bg-purple-800",
      backgroundPosition: "bg-purple-400",
    },
    {
      title: "Creative",
      description: "Design, media, storytelling and content.",
      routeLink: "/search",
      careerNO: "4 careers",
      backgroundColor: "bg-blue-600",
      backgroundPosition: "bg-blue-200",
    },
    {
      title: "Law & Education",
      description: "Legal work, teaching, research and journalism.",
      routeLink: "/search",
      careerNO: "4 careers",
      backgroundColor: "bg-blue-950",
      backgroundPosition: "bg-blue-700",
    },
  ];

  return fields;
};

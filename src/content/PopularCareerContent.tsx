type CareerType = {
  icon: string;
  title: string;
  field: string;
  description: string;
  routeLink: string;
  link: string;
};

type PopularCareerType = CareerType[];

export const PopularCareerContent = (): PopularCareerType => {
  const careers: PopularCareerType = [
    {
      icon: "FT",
      title: "Frontend developer",
      field: "Technology",
      description:
        "Build the parts of websites and steps that people see and use.",
      routeLink: "/search",
      link: "View roadmap",
    },
    {
      icon: "DA",
      title: "Data analyst",
      field: "Technology",
      description: "Turn raw data into answers a business can act on.",
      routeLink: "/search",
      link: "View roadmap",
    },
    {
      icon: "N",
      title: "Nurse",
      field: "Science & Health",
      description: "Care for patients in hospital, clinics and communities.",
      routeLink: "/search",
      link: "View roadmap",
    },
    {
      icon: "L",
      title: "Lawyer",
      field: "Law & Education",
      description:
        "Advise people and organisations and represent them in legal matters.",
      routeLink: "/search",
      link: "View roadmap",
    },
    {
      icon: "UX",
      title: "UI/UX designer",
      field: "Creative",
      description: "Design apps and sites that are easy and pleasant to use.",
      routeLink: "/search",
      link: "View roadmap",
    },
    {
      icon: "A",
      title: "Accountant",
      field: "Business",
      description: "Record, check and report an organisation's finances.",
      routeLink: "/search",
      link: "View roadmap",
    },
    {
      icon: "P",
      title: "Pharmacist",
      field: "Science & Health",
      description:
        "Prepare medicines and advise patients on using them safely.",
      routeLink: "/search",
      link: "View roadmap",
    },
    {
      icon: "CC",
      title: "Content creator",
      field: "Creative",
      description: "Make video, audio or written content for an audience.",
      routeLink: "/search",
      link: "View roadmap",
    },
  ];

  return careers;
};

type FaqType = {
  id: number;
  title: string;
  content: string;
};

type FAQContentType = FaqType[];

const FAQContent = (): FAQContentType => {
  const faq = [
    {
      id: 1,
      title: "What does Roadmap Genius do?",
      content:
        "It turns career idea into a clear step-by-step plan: what the career involves, what to learn first, which tools and resources to use and what mistakes to avoid.",
    },
    {
      id: 2,
      title: "Is this just an AI chatbot?",
      content:
        "No. You don't chat with it. It follows a fixed structure so every roadmap has the same sections and is easy to follow.",
    },
    {
      id: 3,
      title: "Is it suitable for beginners?",
      content:
        "Yes. It assumes you are starting from zero and explains each stage in simple language.",
    },
    {
      id: 4,
      title: "Is the information always correct?",
      content:
        "Roadmaps are AI-generated, so they can contain mistakes. Check salaries, exams and local requirements with official resources before you decide.",
    },
    {
      id: 5,
      title: "Will this replace school or courses?",
      content:
        "No. It helps you choose a path and the right resources before yo commit.",
    },
    {
      id: 6,
      title: "Do i need to research elsewhere?",
      content:
        "For understanding a career, mostly no. For local details like schools, exam and licensing, yes.",
    },
  ];
  return faq;
};

export default FAQContent;

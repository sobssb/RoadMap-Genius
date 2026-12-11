type WorkStep = {
  id: number;
  title: string;
  description: string;
};

export type WorkStepType = WorkStep[];

const WorkStepContent = (): WorkStepType => {
  const workSteps: WorkStepType = [
    {
      id: 1,
      title: "Explore or search",
      description: "Browse popular careers or search for any career.",
    },
    {
      id: 2,
      title: "Explore or search",
      description: "Browse popular careers or search for any career.",
    },
    {
      id: 3,
      title: "Explore or search",
      description: "Browse popular careers or search for any career.",
    },
    {
      id: 4,
      title: "Explore or search",
      description: "Browse popular careers or search for any career.",
    },
  ];

  return workSteps;
};

export default WorkStepContent;

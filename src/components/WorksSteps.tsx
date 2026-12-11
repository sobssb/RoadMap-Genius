import { type WorkStepType } from "../content/WorkStepContent";
import WorkStepContent from "../content/WorkStepContent";

const WorksSteps = () => {
  const workSteps: WorkStepType = WorkStepContent();

  return (
    <>
      {workSteps.length > 0 &&
        workSteps.map((step) => (
          <div
            className="bg-blue-100 p-4 rounded-2xl w-full md:w-fit"
            key={step.id}
          >
            <div className="border-2 border-blue-800 w-6 h-6 grid place-content-center rounded-[50%] my-2">
              {step.id}
            </div>
            <h3 className="font-bold">{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
    </>
  );
};

export default WorksSteps;

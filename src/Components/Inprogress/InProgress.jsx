import React from "react";
import TaskCard from "../TaskCards/TaskCard";

const InProgress = ({ Progress, Resolve, SetResolve }) => {
  return (
    <div className=" h-full text-[#363b3f] w-full">
      <div className="my-5">
        {Progress.map((taskCard) => (
          <TaskCard
            taskCard={taskCard}
            Resolve={Resolve}
            SetResolve={SetResolve}
          ></TaskCard>
        ))}
      </div>
    </div>
  );
};

export default InProgress;

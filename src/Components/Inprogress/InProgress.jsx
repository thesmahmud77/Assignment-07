import React from "react";
import TaskCard from "../TaskCards/TaskCard";

const InProgress = ({ Progress }) => {
  return (
    <div className=" p-5 h-auto text-[#363b3f] ">
      <div className="my-5">
        {Progress.map((taskCard) => (
          <TaskCard taskCard={taskCard}></TaskCard>
        ))}
      </div>
    </div>
  );
};

export default InProgress;

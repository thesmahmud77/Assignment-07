import React from "react";

const TaskCard = ({ taskCard, Resolve, SetResolve, removeProCard }) => {
  const ClickResolveBtn = (resolvBtn) => {
    SetResolve([...Resolve, resolvBtn]);
  };
  return (
    <div className="bg-white p-3 rounded-[5px] mt-5">
      <h1 className="font-bold text-left text-[16px]">{taskCard.title}</h1>
      <button
        onClick={() => ClickResolveBtn(taskCard)}
        className="bg-green-700 h-full px-20 py-2 text-white font-bold rounded-[5px] mt-5"
      >
        Complete
      </button>
    </div>
  );
};

export default TaskCard;

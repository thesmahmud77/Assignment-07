import React from "react";
import ResolveCard from "./ResolveCard";

const ResolveTask = ({ Resolve }) => {
  return (
    <div className=" h-full text-[#363b3f] w-full">
      {Resolve.map((resolveCard) => (
        <ResolveCard resolveCard={resolveCard}></ResolveCard>
      ))}
    </div>
  );
};

export default ResolveTask;

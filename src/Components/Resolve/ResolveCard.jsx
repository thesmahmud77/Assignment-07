import React from "react";

const ResolveCard = ({ resolveCard }) => {
  return (
    <div className="bg-[#e4fcec] p-5 rounded-[5px] mt-5 font-bold">
      <h1>{resolveCard.title}</h1>
    </div>
  );
};

export default ResolveCard;

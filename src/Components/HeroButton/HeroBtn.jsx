import React, { use } from "react";

const HeroBtn = ({ inProgressBtn, ResolvesBtn }) => {
  return (
    <div className="flex items-center justify-between gap-6 mt-15">
      <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white px-6 py-15 rounded-md font-medium w-1/2">
        In-Progress <br />
        <span className="text-4xl font-bold">{inProgressBtn}</span>
      </div>
      <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#22c55e] to-[#10b981] text-white px-6 py-15 rounded-md font-medium w-1/2">
        Resolved
        <br /> <span className="text-4xl font-bold">{ResolvesBtn}</span>
      </div>
    </div>
  );
};

export default HeroBtn;

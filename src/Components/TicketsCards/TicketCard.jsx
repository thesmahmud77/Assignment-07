import React from "react";
import { toast } from "react-toastify";

const TicketCard = ({ cardTicket, Progress, SetProgress }) => {
  // console.log(cardTicket);
  const Progresshandle = (cardData) => {
    // console.log(cardData);
    SetProgress([...Progress, cardData]);
    toast("Card Add in Task Status");
  };
  return (
    <div
      onClick={() => Progresshandle(cardTicket)}
      className=" border-2 p-5 h-auto text-[#363b3f]"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-black">{cardTicket.title}</h2>
        <button class="btn btn-outline btn-primary bg-[#B9F8CF] py-1 px-5 rounded-2xl text-[#0B5E06]">
          Open
        </button>
      </div>
      <div>
        <p className="text-left mt-3">{cardTicket.description}</p>
      </div>
      <div className="flex items-center justify-between mt-5 gap-3">
        <div className="flex items-center justify-between">
          <p>{cardTicket.id}</p>
          <p className="ml-3">{cardTicket.priority}</p>
        </div>
        <div className="flex items-center justify-between">
          <p>{cardTicket.customer}</p>
          <p className="ml-3">{cardTicket.createdAt}</p>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;

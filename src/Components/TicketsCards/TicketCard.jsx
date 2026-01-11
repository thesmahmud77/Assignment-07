import React from "react";

const TicketCard = ({ ticket, Progress, setProgress }) => {
  const SelectedTicket = (ticketData) => {
    setProgress(...Progress, ticketData);
  };
  return (
    <div
      onClick={() => SelectedTicket(ticket)}
      className="p-3 bg-white rounded-sm"
    >
      <div className="flex  justify-between items-center">
        <h3 className="font-bold flex">{ticket.title}</h3>
        <button className="bg-[#B9F8CF] py-1 px-5 rounded-2xl font-bold text-[#0B5E06]">
          {ticket.status}
        </button>
      </div>
      <div className="mt-3">
        <p className="text-left">{ticket.description}</p>
      </div>
      <div className="flex justify-between items-center mt-5">
        <div className="flex justify-between items-center gap-3">
          <p>{ticket.id}</p>
          <p>{ticket.priority}</p>
        </div>
        <div className="flex justify-between items-center gap-3">
          <p>{ticket.customer}</p>
          <p>{ticket.createdAt}</p>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;

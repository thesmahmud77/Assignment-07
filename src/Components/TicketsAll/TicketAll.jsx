import React, { use } from "react";
import TicketCard from "../TicketsCards/TicketCard";
import InProgress from "../Inprogress/InProgress";

const TicketAll = ({ ticketPromise, Progress, SetProgress }) => {
  const tickets = use(ticketPromise);
  //   console.log(tickets);

  return (
    <div>
      <h1 className="font-bold text-2xl text-left py-8">Customer Tickets</h1>
      <div className="grid grid-cols-2 gap-4 m-5">
        {tickets.map((cardTicket) => (
          <TicketCard
            cardTicket={cardTicket}
            Progress={Progress}
            SetProgress={SetProgress}
          ></TicketCard>
        ))}
      </div>
    </div>
  );
};

export default TicketAll;

import React, { use } from "react";
import TicketCard from "../TicketsCards/TicketCard";

const Tickets = ({ ticketPromise, Progress }) => {
  const AllTickets = use(ticketPromise);
  return (
    <div className="grid grid-cols-2 gap-4">
      {AllTickets.map((ticket) => (
        <TicketCard
          Progress={Progress}
          setProgress={setProgress}
          ticket={ticket}
        ></TicketCard>
      ))}
    </div>
  );
};

export default Tickets;

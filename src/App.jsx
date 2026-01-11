import { Suspense } from "react";
import "./App.css";
import Tickets from "./Components/TicketsAll/Tickets";

function App() {
  const ticketPromise = fetch("./public/Tickets.json").then((res) =>
    res.json()
  );
  return (
    <div className="bg-[#F5F5F5]">
      <div className="flex items-center gap-10 m-10">
        <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white px-6 py-10 rounded-md font-medium w-1/2">
          <p>In-Progress</p>
          <h1 className="font-bold text-4xl">0</h1>
        </div>
        <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#22c55e] to-[#10b981] text-white px-6 py-10 rounded-md font-medium w-1/2">
          <p>Resolved</p>
          <h1 className="font-bold text-4xl">0</h1>
        </div>
      </div>

      <Suspense fallback={<h2>Loading tickets...</h2>}>
        <Tickets ticketPromise={ticketPromise}></Tickets>
      </Suspense>
    </div>
  );
}

export default App;

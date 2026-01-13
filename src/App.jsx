import { Suspense, useState } from "react";
import "./App.css";
import TicketAll from "./Components/TicketsAll/TicketAll";
import InProgress from "./Components/Inprogress/InProgress";
import NavBar from "./NavBar/NavBar";
import HeroBtn from "./Components/HeroButton/HeroBtn";

function App() {
  const ticketPromise = fetch("./public/Tickets.json").then((res) =>
    res.json()
  );

  const [Progress, SetProgress] = useState([]);
  console.log(Progress);
  return (
    <div className="bg-[#F5F5F5]">
      <div className="navbar">
        <NavBar></NavBar>
      </div>
      <div className="heroBtn">
        <HeroBtn SetProgress={SetProgress} Progress={Progress}></HeroBtn>
      </div>
      <div className="AllCardContent flex justify-between flex  justify-between">
        <div className="CardContent mt-12 w-3/4">
          <Suspense fallback={<h1>Tickets Loading....</h1>}>
            <TicketAll
              ticketPromise={ticketPromise}
              Progress={Progress}
              SetProgress={SetProgress}
            ></TicketAll>
          </Suspense>
        </div>
        <div className="sideMenu w-1/4 mt-12">
          <h1 className="text-2xl font-bold text-left">Task Status</h1>
          <InProgress Progress={Progress}></InProgress>
        </div>
      </div>
    </div>
  );
}

export default App;

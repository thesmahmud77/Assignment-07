import { Suspense, useState } from "react";
import "./App.css";
import TicketAll from "./Components/TicketsAll/TicketAll";
import InProgress from "./Components/Inprogress/InProgress";
import NavBar from "./NavBar/NavBar";
import HeroBtn from "./Components/HeroButton/HeroBtn";
import ResolveTask from "./Components/Resolve/ResolveTask";
import { ToastContainer, toast } from "react-toastify";

const ticketPromise = fetch("./Tickets.json").then((res) => res.json());

function App() {
  const [Progress, SetProgress] = useState([]);
  const inProgressBtn = Progress.length;

  const [isSelected, setisSelected] = useState(false);

  const [Resolve, SetResolve] = useState([]);
  console.log(Resolve);
  const ResolvesBtn = Resolve.length;

  return (
    <div className="bg-[#F5F5F5]">
      <div className="navbar">
        <NavBar></NavBar>
      </div>
      <div className="heroBtn">
        <HeroBtn
          inProgressBtn={inProgressBtn}
          ResolvesBtn={ResolvesBtn}
        ></HeroBtn>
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
        <div className="TaskWrapper w-1/4">
          <div className="sideMenu  mt-12">
            <h1 className="text-2xl font-bold text-left">Task Status</h1>
            <InProgress
              Progress={Progress}
              Resolve={Resolve}
              SetResolve={SetResolve}
              isSelected={isSelected}
              setisSelected={setisSelected}
            ></InProgress>
          </div>
          <div className="resolveTask">
            <h1 className="text-2xl font-bold text-left">Resolved Task</h1>
            <ResolveTask Resolve={Resolve}></ResolveTask>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default App;

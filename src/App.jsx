import Dashboard from "./pages/Dashboard";
import Topbar from "./components/Topbar";
import Sidebar from "./Components/Sidebar";
import { useEffect, useState } from "react";
import Team from "./pages/Team";
import Profile from "./pages/Profile";
import Report from "./pages/Report";
import Calendar from "./pages/Calendar";

function App() {
  const [isOpen, setIsOpen] = useState(() => {
    return localStorage.getItem("currentPage") || "dashboard";
  });
  useEffect(() => {
    localStorage.setItem("currentPage", isOpen);
  }, [isOpen]);

  return (
    <div className="h-screen w-full flex overflow-hidden">
      <div className="w-56 fixed left-0 top-0 h-screen">
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>

      <div className="flex-1 ml-56 flex flex-col h-screen">
        <div className="fixed top-0 left-56 right-0 z-10 bg-white">
          <Topbar />
        </div>

        <main className="flex-1 mt-[70px] hide-scrollbar overflow-y-auto p-4">
          {isOpen === "dashboard" && <Dashboard />}
          {isOpen === "calendar" && <Calendar />}
          {isOpen === "team" && <Team />}
          {isOpen === "profile" && <Profile />}
          {isOpen === "reports" && <Report />}
        </main>
      </div>
    </div>
  );
}

export default App;

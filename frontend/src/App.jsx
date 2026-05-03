import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SkyBackground from "./components/SkyBackground";
import Home from "./pages/Home";
import Flights from "./pages/Flights";
import Passengers from "./pages/Passengers";
import Tickets from "./pages/Tickets";
import QueryRunner from "./pages/QueryRunner";
import Credits from "./pages/Credits";

function App() {
  return (
    <BrowserRouter>
      <SkyBackground />

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10">
          <Routes>
            <Route path="/"           element={<Home />} />
            <Route path="/flights"    element={<Flights />} />
            <Route path="/passengers" element={<Passengers />} />
            <Route path="/tickets"    element={<Tickets />} />
            <Route path="/query"      element={<QueryRunner />} />
            <Route path="/credits"    element={<Credits />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
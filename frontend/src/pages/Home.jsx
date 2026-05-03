import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className=" justify-self-center mt-14">

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm mb-8 overflow-hidden w-[600px]">

        <div className="flex items-center justify-center gap-8 px-8 py-6 border-b border-slate-100 bg-slate-50">
          
          <div className="flex flex-col items-center gap-2">
            <div className="w-25 h-25  flex items-center justify-center text-xs font-semibold text-center leading-snug select-none">
              <img src="../../images/SCU Logo.png"></img>
            </div>
            
          </div>

         
          <div className="h-16 w-px bg-slate-200"></div>

          
          <div className="flex flex-col items-center gap-2">
            <div className="w-25 h-25   flex items-center justify-center  text-xs font-semibold text-center leading-snug select-none">
              <img src="../../images/Faculty_logo.png"></img>
            </div>
            
          </div>
        </div>

      
        <div className="px-10 py-10 text-center h-[300px]">
          <span className="inline-block bg-sky-100 text-sky-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider mt-7">
            Database Project
          </span>
          <h2 className="text-4xl font-bold text-slate-800 mb-3">
            Airline System
          </h2>
          <div className="flex gap-3 justify-center flex-wrap mt-[50px]">
            <button
              onClick={() => navigate("/flights")}
              className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm"
            >
              Browse Flights
            </button>
            <button
              onClick={() => navigate("/query")}
              className="bg-white hover:bg-slate-50 text-slate-700 font-semibold px-6 py-2.5 rounded-lg border border-slate-300 transition-colors text-sm"
            >
              Run a Query
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
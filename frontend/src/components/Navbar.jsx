import { NavLink } from "react-router-dom";
import { useState } from "react";

const links = [
  { to: "/",           label: "Home",},
  { to: "/flights",    label: "Flights" },
  { to: "/passengers", label: "Passengers" },
  { to: "/tickets",    label: "Tickets" },
  { to: "/query",      label: "Query Runner" },
  { to: "/credits",    label: "Credits" },
];

export default function Navbar() {

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className=" mx-auto px-6 flex items-center  h-14">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-800 text-base ml-4 ">Airline System</span>
        </div>
        <div className=" flex items-center gap-1 ml-90">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `px-4 py-1.5 rounded-md text-sm font-medium  ${
                  isActive
                    ? "bg-sky-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
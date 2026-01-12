import React from "react";
import { Film } from "lucide-react";

function Header() {
  return (
    <div className="flex flex-row justify-start items-center gap-1  p-6 bg-linear-to-r from-purple-700 to-indigo-600 text-white">
      <Film />
      <h1 className="font-semibold tracking-tight flex items-center gap-2 text-2xl">
        Movie Survey
      </h1>
    </div>
  );
}

export default Header;

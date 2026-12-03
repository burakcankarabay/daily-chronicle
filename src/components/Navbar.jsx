import { Bell, Search, User } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 border-b border-slate-800  bg-slate-950 z-50">
      <div className="px-6 h-16 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-6 bg-red-600 rounded-sm"></span>
          <div className=" text-slate-100 font-bold transition-colors tracking-wider">
            DAILY CHRONICLE
          </div>
        </div>

        <ul className="text-slate-400 gap-5 hidden md:flex">
          <li className="hover:text-white cursor-pointer ">World</li>
          <li className="hover:text-white cursor-pointer">Economy</li>
          <li className="hover:text-white cursor-pointer">Tech</li>
          <li className="hover:text-white cursor-pointer">Sports</li>
          <li className="hover:text-white cursor-pointer">Science</li>
          <li className="hover:text-white cursor-pointer">Culture</li>
        </ul>
        <div className="text-slate-400 flex items-center gap-4">
          <button className="cursor-pointer hover:text-white">
            <Search />
          </button>
          <button className="cursor-pointer hover:text-white">
            <Bell />
          </button>
          <button className="cursor-pointer hover:text-white">
            <User />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

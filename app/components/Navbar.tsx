import { useState, useRef, useEffect } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import logo from "~/assets/mini-logo.png";
import {
  Bars3Icon,
  XMarkIcon,
  Squares2X2Icon,
  RectangleStackIcon,
  FolderIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

interface NavbarProps {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export default function Navbar({ sidebarOpen, toggleSidebar }: NavbarProps) {
  const navigate = useNavigate(); // <-- inisialisasi navigate untuk redirect logout

  // PLUS DROPDOWN
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // PROFILE DROPDOWN
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;

      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // FUNGSI LOGOUT
  function handleLogout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
    }
    navigate("/login");
  }

  return (
    <nav
      className="w-full h-16 px-4 flex items-center justify-between
      bg-gradient-to-r from-[#0b0b2e] via-[#0e103f] to-[#0b0b2e] text-white"
    >
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-white/10 rounded-lg"
        >
          {sidebarOpen ? (
            <XMarkIcon className="w-6 h-6" />
          ) : (
            <Bars3Icon className="w-6 h-6" />
          )}
        </button>
        <NavLink to="/">
          <img src={logo} alt="Logo" className="h-6 object-contain" />
        </NavLink>
      </div>

      {/* SEARCH */}
      <div className="flex-1 max-w-2xl px-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for flashcards"
            className="w-full bg-[#2a3350] text-white placeholder-gray-300
            rounded-full py-2.5 pl-10 pr-4 focus:outline-none
            focus:ring-2 focus:ring-indigo-500"
          />
          <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        {/* PLUS DROPDOWN */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="w-10 h-10 rounded-full bg-indigo-500
            flex items-center justify-center text-xl
            hover:bg-indigo-600 transition"
          >
            +
          </button>

          {open && (
            <ul
              className="absolute right-0 mt-2 w-56 bg-white text-gray-800
              rounded-xl shadow-lg border z-50"
            >
              <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer">
                <Squares2X2Icon className="w-5 h-5 text-indigo-600" />
                Create Class
              </li>
              <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer">
                <RectangleStackIcon className="w-5 h-5 text-indigo-600" />
                Flashcard Sets
              </li>
              <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer">
                <FolderIcon className="w-5 h-5 text-indigo-600" />
                Folder
              </li>
            </ul>
          )}
        </div>

        {/* PROFILE DROPDOWN */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="focus:outline-none"
          >
            <img
              src="https://i.pravatar.cc/40"
              className="w-10 h-10 rounded-full border-2 border-white/20"
            />
          </button>

          {profileOpen && (
            <div
              className="absolute right-0 mt-2 w-64 bg-white text-gray-800
              rounded-xl shadow-lg border z-50 overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-4 border-b">
                <img
                  src="https://i.pravatar.cc/48"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold">John Doe</p>
                  <p className="text-sm text-gray-500">john.doe@email.com</p>
                </div>
              </div>

              <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100">
                <Cog6ToothIcon className="w-5 h-5" />
                Settings
              </button>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-red-600"
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

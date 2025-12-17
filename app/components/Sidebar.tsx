import {
  HomeIcon,
  BookOpenIcon,
  BellIcon,
  PlusIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { NavLink } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
}

const baseItem = "flex items-center gap-3 px-3 py-2 rounded transition";

export default function Sidebar({ isOpen }: SidebarProps) {
  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-16"
      } bg-gray-900 text-white flex flex-col transition-all duration-300`}
    >
      <nav className="flex-1 px-2 py-4 space-y-2">
        {/* ===== BAGIAN 1 : MENU UTAMA ===== */}
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${baseItem} ${
              isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-800"
            }`
          }
        >
          <HomeIcon className="w-6 h-6" />
          {isOpen && <span>Home</span>}
        </NavLink>

        <NavLink
          to="/library"
          className={({ isActive }) =>
            `${baseItem} ${
              isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-800"
            }`
          }
        >
          <BookOpenIcon className="w-6 h-6" />
          {isOpen && <span>Your Library</span>}
        </NavLink>

        <NavLink
          to="/notifications"
          className={({ isActive }) =>
            `${baseItem} ${
              isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-800"
            }`
          }
        >
          <BellIcon className="w-6 h-6" />
          {isOpen && <span>Notifications</span>}
        </NavLink>

        {/* Divider */}
        <div className="border-t border-gray-700 my-3" />

        {/* ===== BAGIAN 2 : YOUR CLASSES ===== */}
        {isOpen && (
          <h3 className="px-3 text-gray-400 uppercase text-xs mb-1">
            Your Classes
          </h3>
        )}
        <NavLink
          to="/new-class"
          className={({ isActive }) =>
            `${baseItem} ${
              isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-800"
            }`
          }
        >
          <PlusIcon className="w-5 h-5" />
          {isOpen && <span>New Class</span>}
        </NavLink>

        {/* Divider */}
        <div className="border-t border-gray-700 my-3" />

        {/* ===== BAGIAN 3 : ACTIVITY ===== */}
        <NavLink
          to="/activity"
          className={({ isActive }) =>
            `${baseItem} ${
              isActive ? "bg-indigo-600 text-white" : "hover:bg-gray-800"
            }`
          }
        >
          <ClockIcon className="w-6 h-6" />
          {isOpen && <span>Assign Activity</span>}
        </NavLink>
      </nav>
    </aside>
  );
}

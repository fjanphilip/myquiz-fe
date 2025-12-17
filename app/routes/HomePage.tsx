import { useState, useRef, useEffect } from "react";
import {
  Squares2X2Icon,
  RectangleStackIcon,
  BookOpenIcon,
  PencilSquareIcon,
  ClockIcon,
  PlayCircleIcon,
  BoltIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import { NavLink } from "react-router";

function useOutsideClick(
  ref: React.RefObject<HTMLDivElement>,
  handler: () => void
) {
  useEffect(() => {
    const listener = (event: MouseEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) return;
      handler();
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [handler, ref]);
}

export default function HomePage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [playOpen, setPlayOpen] = useState(false);

  const createRef = useRef<HTMLDivElement>(null);
  const playRef = useRef<HTMLDivElement>(null);

  useOutsideClick(createRef, () => setCreateOpen(false));
  useOutsideClick(playRef, () => setPlayOpen(false));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* ================= CREATE CONTENT ================= */}
      <div
        ref={createRef}
        className="relative bg-white rounded-2xl shadow p-6 hover:shadow-lg transition"
      >
        <button
          onClick={() => setCreateOpen(!createOpen)}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <Squares2X2Icon className="w-8 h-8 text-indigo-600" />
            <h3 className="text-lg font-semibold text-black">Create Content</h3>
          </div>
          <ChevronDownIcon
            className={`w-5 h-5 transition ${createOpen ? "rotate-180" : ""}`}
          />
        </button>

        {createOpen && (
          <ul className="absolute left-0 right-0 mt-4 bg-white rounded-xl border shadow-lg overflow-hidden z-10">
            <NavLink to="/flashcards">
              <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer text-black">
                <RectangleStackIcon className="w-5 h-5 text-indigo-600" />
                Flashcard Sets
              </li>
            </NavLink>
            <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer text-black">
              <BookOpenIcon className="w-5 h-5 text-indigo-600" />
              Study Guide
            </li>
            <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer text-black">
              <PencilSquareIcon className="w-5 h-5 text-indigo-600" />
              Practice Test
            </li>
          </ul>
        )}
      </div>

      {/* ================= ASSIGN ACTIVITY ================= */}
      <div className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition cursor-pointer">
        <div className="flex items-center gap-4">
          <ClockIcon className="w-8 h-8 text-green-600" />
          <h3 className="text-lg font-semibold text-black">Assign Activity</h3>
        </div>
      </div>

      {/* ================= PLAY CLASS GAMES ================= */}
      <div
        ref={playRef}
        className="relative bg-white rounded-2xl shadow p-6 hover:shadow-lg transition"
      >
        <button
          onClick={() => setPlayOpen(!playOpen)}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <PlayCircleIcon className="w-8 h-8 text-purple-600" />
            <h3 className="text-lg font-semibold text-black">
              Play Class Games
            </h3>
          </div>
          <ChevronDownIcon
            className={`w-5 h-5 transition ${playOpen ? "rotate-180" : ""}`}
          />
        </button>

        {playOpen && (
          <ul className="absolute left-0 right-0 mt-4 bg-white rounded-xl border shadow-lg overflow-hidden z-10">
            <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer text-black">
              <PlayCircleIcon className="w-5 h-5 text-purple-600" />
              Live
            </li>
            <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer text-black">
              <BoltIcon className="w-5 h-5 text-purple-600" />
              Blast
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}

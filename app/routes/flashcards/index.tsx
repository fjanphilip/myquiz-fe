import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusIcon } from "@heroicons/react/24/outline";
import api from "~/lib/api";

interface StudySet {
  id: number;
  title: string;
  description?: string;
}

export default function FlashcardsIndex() {
  const navigate = useNavigate();
  const [sets, setSets] = useState<StudySet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSets() {
      try {
        const res = await api.get("/study-sets");
        setSets(res.data.data); // Laravel Resource Collection
      } catch (err: any) {
        console.error(err);
        if (err.response?.status === 401) {
          navigate("/login");
        } else {
          setError("Failed to load flashcard sets");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchSets();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex justify-center py-16 text-gray-500">
        Loading flashcard sets...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* ===== HEADER ===== */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Flashcard Sets
          </h1>
          <p className="text-sm text-gray-500">
            Create and manage your study sets
          </p>
        </div>

        <button
          onClick={() => navigate("/flashcards/new")}
          className="inline-flex items-center gap-2 px-4 py-2
          bg-indigo-600 text-white rounded-lg
          hover:bg-indigo-700 transition"
        >
          <PlusIcon className="w-5 h-5" />
          Create Set
        </button>
      </div>

      {error && (
        <p className="text-red-600 text-sm bg-red-50 p-3 rounded">{error}</p>
      )}

      {/* ===== CONTENT ===== */}
      {sets.length === 0 ? (
        <div className="border border-dashed rounded-xl p-10 text-center">
          <p className="text-gray-500 mb-4">
            You don’t have any flashcard sets yet.
          </p>
          <button
            onClick={() => navigate("/flashcards/new")}
            className="text-indigo-600 font-medium hover:underline"
          >
            Create your first set
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sets.map((set) => (
            <div
              key={set.id}
              onClick={() => navigate(`/flashcards/${set.id}`)}
              className="cursor-pointer bg-white rounded-xl
              border hover:shadow-lg transition
              p-5"
            >
              <h3 className="font-semibold text-lg text-gray-900">
                {set.title}
              </h3>

              {set.description && (
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {set.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

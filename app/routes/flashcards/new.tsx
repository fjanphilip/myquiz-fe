import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "~/lib/api";

export default function CreateFlashcardSet() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await api.post("/study-sets", {
        title,
        description: description || null,
      });

      navigate("/flashcards");
    } catch (err: any) {
      console.error(err);

      if (err.response?.status === 401) {
        setError("Session expired. Please login again.");
        navigate("/login");
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl bg-white p-6 rounded shadow"
    >
      <h2 className="text-lg font-semibold mb-4 text-black">
        Create Flashcard Set
      </h2>

      {/* Title */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1 text-black">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border rounded px-3 py-2 focus:ring focus:ring-indigo-200 text-black"
          placeholder="e.g. Biology Chapter 1"
        />
      </div>

      {/* Description */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1 text-black">
          Description (optional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full border rounded px-3 py-2 focus:ring focus:ring-indigo-200 text-black"
          placeholder="Short description of this set"
        />
      </div>

      {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/flashcards")}
          className="px-4 py-2 border rounded text-black"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

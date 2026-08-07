import { useState } from "react"; 
import api from "../services/api";
function NoteCard({
  note,
  onDelete,
  onArchive,
handleEdit 
}) {

  const [summary, setSummary] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleSummary = async () => {

    setLoading(true);

    const result =
      await api.post("/gemini/summary",
        {description: note.description}
      );

    setSummary(result.data.summary);

    setLoading(false);
  };

  return (

    <div className="group bg-white/90 backdrop-blur-md border border-gray-100 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300 p-6 flex flex-col gap-5">

      <div className="flex justify-between items-start gap-4">

        <div>

          <h2 className="text-2xl font-black text-blue-700 break-words">
            {note.title}
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Smart AI Note
          </p>

        </div>

      </div>

      <div className="bg-slate-50 p-4 rounded-2xl">

        <p className="text-gray-700 leading-7 whitespace-pre-line break-words">

          {note.description}

        </p>

      </div>

      <div className="flex flex-wrap gap-3">

        <button
          onClick={handleSummary}
          className="flex-1 min-w-[120px] bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-2xl font-bold shadow-lg"
        >
          AI Summary
        </button>

<button onClick={() => handleEdit(note)} 
className="flex-1 min-w-[120px] bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-2xl font-bold shadow-lg" >
  Edit Note
</button>
        
        <button
          onClick={() => onArchive(note)}
          className="flex-1 min-w-[120px] bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-2xl font-bold shadow-lg"
        >
          Archive
        </button>

        <button
          onClick={() => onDelete(note._id)}
          className="flex-1 min-w-[120px] bg-red-500 hover:bg-red-600 text-white py-3 rounded-2xl font-bold shadow-lg"
        >
          Delete
        </button>

      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-4 min-h-[120px]">

        <h3 className="font-bold text-indigo-700 mb-2">
          AI Summary
        </h3>

        {
          loading
          ? (
              <div className="flex items-center gap-3">

                <div className="w-4 h-4 rounded-full bg-purple-500 animate-bounce"></div>

                <p className="text-purple-700 font-semibold">
                  Generating Summary...
                </p>

              </div>
            )
          : (
              <p className="text-gray-700 leading-7 whitespace-pre-line">

                {summary || "AI summary will appear here..."}

              </p>
            )
        }

      </div>

    </div>

  )
}

export default NoteCard



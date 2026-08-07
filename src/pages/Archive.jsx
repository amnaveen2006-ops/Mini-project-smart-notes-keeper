import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Archive() {
  const [notes, setNotes] = useState([]);

  const token = localStorage.getItem("token");

  const fetchNotes = async () => {
    try{
    const res = await api.get("/notes");

    const archived = res.data.filter(
      (note) => note.archived
    );

    setNotes(archived);
    }
  catch(error){
    console.log(error.message)
  }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const restoreNote = async (note) => {
    try{
    const updated = {
      ...note,
      archived: false
    };
await api.put(
      `/notes/${note._id}`,
      updated
    );

    fetchNotes();
  }
catch(error){
  console.log(error.message)
}
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-100">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-10">
          <h1 className="text-5xl font-black text-amber-700">
            Archived Notes
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Restore your archived smart notes
          </p>
        </div>

        {notes.length === 0 ? (
          <div className="bg-white p-12 rounded-[35px] shadow-xl text-center">
            <h1 className="text-4xl font-black text-gray-700">
              No Archived Notes
            </h1>

            <p className="text-gray-500 mt-3">
              Archived notes will appear here
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {notes.map((note) => (
              <div
                key={note._id}
                className="bg-white/90 backdrop-blur-md rounded-[35px] shadow-xl p-6 border border-yellow-100 hover:shadow-2xl transition duration-300"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-amber-700 break-words">
                      {note.title}
                    </h2>

                    <p className="text-sm text-gray-400 mt-1">
                      Archived Smart Note
                    </p>
                  </div>

                  <div className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold">
                    Archived
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl mt-5">
                  <p className="text-gray-700 leading-7 whitespace-pre-line break-words">
                    {note.description}
                  </p>
                </div>

                <button
                  onClick={() =>
                    restoreNote(note)
                  }
                  className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-[1.02] text-white py-4 rounded-2xl font-black shadow-lg transition duration-300"
                >
                  Restore Note
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Archive;
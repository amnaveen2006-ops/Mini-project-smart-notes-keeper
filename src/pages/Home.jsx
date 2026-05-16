import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";

function Home() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  const fetchNotes = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const res = await axios.get(
      `http://localhost:3000/notes?userId=${user.id}`
    );

    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (note) => {
    const user = JSON.parse(localStorage.getItem("user"));

    const newNote = {
      ...note,
      userId: user.id
    };

    await axios.post(
      "http://localhost:3000/notes",
      newNote
    );

    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(
      `http://localhost:3000/notes/${id}`
    );

    fetchNotes();
  };

  const archiveNote = async (note) => {
    const updated = {
      ...note,
      archived: true
    };

    await axios.put(
      `http://localhost:3000/notes/${note.id}`,
      updated
    );

    fetchNotes();
  };

  const filteredNotes = notes.filter(
    (note) =>
      !note.archived &&
      note.title
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-100 to-indigo-100">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="bg-white rounded-3xl shadow-lg p-4 border border-gray-100">
            <input
              type="text"
              placeholder="Search your notes..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full bg-transparent text-lg p-2 outline-none"
            />
          </div>
        </div>

        <NoteForm addNote={addNote} />

        {filteredNotes.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl text-center shadow-lg">
            <h1 className="text-3xl font-black text-gray-700">
              No Notes Found
            </h1>

            <p className="text-gray-500 mt-3">
              Create your first smart note
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={deleteNote}
                onArchive={archiveNote}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
import { useState, useEffect } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";

function Home() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
const [title, setTitle] =
    useState("");
const [description, setDescription] =
    useState("");

  const [editNotes, setEditNotes] = 
useState(null)

  const token = localStorage.getItem("token");

  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");

      setNotes(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (note) => {
    try {
      await api.post("/notes", note);
fetchNotes();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteNote = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
fetchNotes();
    } catch (error) {
      console.error(error);
    }
  };

  const archiveNote = async (note) => {
    try {
      const updated = {
        ...note,
        archived: true,
      };

      await api.put(`/notes/${note._id}`, updated, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchNotes();
    } catch (error) {
      console.error(error);
    }
  };
const handleEdit = (notes) => {
setTitle(notes.title)
setDescription(notes.description)
setEditNotes(notes)
}
  const handleUpdate = async () => {
  try{
  await api.put(`/notes/${editNotes._id}`,{
    title,
    description
    });
  setTitle("")
  setDescription("")
  setEditNotes(null)
    fetchNotes();
}
catch(error){
  console.log(error.message)
}
}
  
const filteredNotes = notes.filter(
    (note) =>
      !note.archived &&
      note.title.toLowerCase().includes(search.toLowerCase())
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
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-lg p-2 outline-none"
            />
          </div>
        </div>

        <NoteForm
         addNote={addNote} 
         handleUpdate = {handleUpdate}
         editNotes = {editNotes}
         title = {title}
         description = {description}
setTitle = {setTitle}         
         setDescription = {setDescription}
         />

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
                key={note._id}
                note={note}
                onDelete={deleteNote}
                onArchive={archiveNote}
              handleEdit = {handleEdit}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;

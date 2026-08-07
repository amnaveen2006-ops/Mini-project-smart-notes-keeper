import { useState, useEffect} from "react";
function NoteForm({ addNote, editNotes, handleUpdate, 
title, setTitle, description, setDescription
  }) {

    useEffect(() =>{
if(editNotes){
  setTitle(editNotes.title)
setDescription(editNotes.description)
}
},[editNotes])

    const handleSubmit = (e) => {

    e.preventDefault();
if(editNotes){handleUpdate()}
    else {const note = {
      title,
      description,
      archived: false
    };

    addNote(note);

    setTitle("");
    setDescription("");
  }};

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white/80 backdrop-blur-lg border border-white shadow-2xl rounded-3xl p-6 mb-8"
    >

      <div className="flex flex-col gap-5">

        <div>

          <label className="font-bold text-gray-700">
            Note Title
          </label>

          <input
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full mt-2 border border-gray-200 p-4 rounded-2xl bg-gray-50 focus:ring-2 focus:ring-blue-400"
          />

        </div>

        <div>

          <label className="font-bold text-gray-700">
            Note Description
          </label>

          <textarea
            placeholder="Write your note..."
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="w-full mt-2 border border-gray-200 p-4 rounded-2xl h-40 resize-none bg-gray-50 focus:ring-2 focus:ring-blue-400"
          />

        </div>

        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-[1.02] text-white py-4 rounded-2xl font-bold text-lg shadow-xl">
{editNotes?"Update Note":"Add Note"}
          </button>

      </div>

    </form>

  )
}

export default NoteForm



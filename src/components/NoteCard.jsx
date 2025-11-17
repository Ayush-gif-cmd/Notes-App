import { useState } from "react";

export default function NoteCard({ note, deleteNote, updateNote }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(note.title);
  const [editedContent, setEditedContent] = useState(note.content);

  const handleSave = () => {
    updateNote({
      ...note,
      title: editedTitle,
      content: editedContent,
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition">
      {isEditing ? (
        <>
          <input
            className="border-b border-gray-300 w-full mb-2 focus:outline-none focus:border-green-500"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
          />
          <textarea
            className="w-full resize-none border-b border-gray-300 focus:outline-none focus:border-green-500 mb-2"
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <button
              onClick={handleSave}
              className="text-green-600 hover:text-green-800 font-semibold"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="text-gray-500 hover:text-gray-700 font-semibold"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h2 className="font-semibold text-lg text-green-700">{note.title}</h2>
          <p className="text-gray-700 mt-2 whitespace-pre-wrap">{note.content}</p>
          <small className="text-gray-400 mt-2 block">{note.date}</small>
          <div className="flex justify-end gap-3 mt-3">
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-500 hover:text-blue-700 font-medium"
            >
              Edit
            </button>
            <button
              onClick={() => deleteNote(note.id)}
              className="text-red-500 hover:text-red-700 font-medium"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

import { useState } from "react";

export default function NoteForm({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;

    const newNote = {
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleString(),
    };

    addNote(newNote);
    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow p-4 flex flex-col gap-3"
    >
      <input
        type="text"
        placeholder="Note title..."
        className="border-b border-gray-300 focus:outline-none focus:border-green-500 p-2 text-lg font-medium"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your note here..."
        className="resize-none h-24 border-b border-gray-300 focus:outline-none focus:border-green-500 p-2"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <button
        type="submit"
        className="bg-green-600 hover:bg-green-700 text-white rounded-lg py-2 transition"
      >
        Add Note
      </button>
    </form>
  );
}

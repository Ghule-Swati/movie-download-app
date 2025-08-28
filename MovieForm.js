import React, { useState } from "react";

function MovieForm({ addMovie }) {
  const [title, setTitle] = useState("");
  const [poster, setPoster] = useState("");
  const [link, setLink] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !poster || !link) return alert("Fill all fields!");

    addMovie({ title, poster, link });

    setTitle("");
    setPoster("");
    setLink("");
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="🎥 Movie Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="🖼 Poster URL"
        value={poster}
        onChange={(e) => setPoster(e.target.value)}
      />
      <input
        type="text"
        placeholder="🔗 Download/Stream Link"
        value={link}
        onChange={(e) => setLink(e.target.value)}
      />
      <button type="submit">➕ Add Movie</button>
    </form>
  );
}

export default MovieForm;

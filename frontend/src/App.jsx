import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/notes";

  // Load notes
  const getNotes = async () => {
    const res = await axios.get(API);
    setNotes(res.data);
  };

  useEffect(() => {
    getNotes();
  }, []);

  // Add note
  const addNote = async () => {
    if (!title || !content) return;

    await axios.post(API, { title, content });

    setTitle("");
    setContent("");
    getNotes();
  };

  // Delete note
  const deleteNote = async (id) => {
    await axios.delete(`${API}/${id}`);
    getNotes();
  };

  // Edit note
  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note._id);
  };

  // Update note
  const updateNote = async () => {
    await axios.put(`${API}/${editId}`, { title, content });

    setEditId(null);
    setTitle("");
    setContent("");
    getNotes();
  };

  return (
    <div style={{padding:"30px"}}>

      <h1>Notepad</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <br/><br/>

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e)=>setContent(e.target.value)}
      />

      <br/><br/>

      {editId ? (
        <button onClick={updateNote}>Update Note</button>
      ) : (
        <button onClick={addNote}>Add Note</button>
      )}

      <hr/>

      <h2>Notes</h2>

      {notes.map((note)=>(
        <div key={note._id} style={{
          border:"1px solid black",
          padding:"10px",
          margin:"10px"
        }}>

          <h3>{note.title}</h3>
          <p>{note.content}</p>

          <button onClick={()=>editNote(note)}>Edit</button>

          <button onClick={()=>deleteNote(note._id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default App;
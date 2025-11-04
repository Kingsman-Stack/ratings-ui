import { useState } from "react";
import NoteForm from "./components/noteform";

const App = () => {
  const [notes, setNotes] = useState([])

  return <div className='max-w-lg max-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lgg'>
    <h2 className='text-2xl font-bold mb-4 text-center'>📝Note App</h2>

    <NoteForm notes={notes} setNotes={setNotes}/>
    </div>;
};

export default App;
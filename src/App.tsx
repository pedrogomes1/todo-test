import "./App.css";
import { useState } from "react";

//TODO:

// Exibir lista
// Editar item da lista
// Excluir item da lista

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState<string[]>([]);

  const addToList = () => {
    setList((prev) => [...prev, task]);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
      <div>
        <input
          type="text"
          onChange={(event) => setTask(event.target.value)}
          style={{
            padding: 15,
            width: "200px",
            height: "20px",
            borderRadius: "5px",
            border: 0,
            marginRight: "15px",
          }}
        />
        <button style={{ height: "50px" }} onClick={addToList}>
          Adicionar
        </button>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";

export default function Form({ addItem }) {
  const [description, setText] = useState("");
  const [quantity, setQuant] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    if (!description) return;
    const task = {
      id: new Date().toLocaleTimeString(),
      description,
      quantity,
      packed: false,
    };
    addItem(task);
    setText("");
    setQuant(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What to do next ⁉</h3>
      <select
        value={quantity}
        onChange={(e) => setQuant(Number(e.target.value))}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => setText(e.target.value)}
      ></input>
      <button>Add</button>
    </form>
  );
}

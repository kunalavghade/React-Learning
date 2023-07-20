import { useState } from "react";

// const items = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: true },
// ];

export default function App() {
  const [items, setItems] = useState([]);

  function addItem(i) {
    setItems((items) => [i, ...items]);
  }

  function updateItem(id) {
    setItems((items) =>
      items.map((i) => (i.id === id ? { ...i, packed: !i.packed } : i))
    );
  }
  function deleteItem(i) {
    setItems((items) => items.filter((it) => it.id !== i));
  }

  return (
    <div className="app">
      <Logo />
      <Form addItem={addItem} key="form" />
      <PackList
        items={items}
        deleteItem={deleteItem}
        updateItem={updateItem}
        key="packlist"
      />
      <Stats items={items} />
    </div>
  );
}

function Logo() {
  return <h1> 📃 To Do List 📃</h1>;
}

function Form({ addItem }) {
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

function PackList({ items, deleteItem, updateItem }) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <Item
            item={item}
            deleteItem={deleteItem}
            updateItem={updateItem}
            key={item.id}
          />
        ))}
      </ul>
    </div>
  );
}

function Item({ item, deleteItem, updateItem }) {
  return (
    <li>
      <input type="checkbox" onChange={() => updateItem(item.id)} />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => deleteItem(item.id)}>❌</button>
    </li>
  );
}
function Stats({ items }) {
  const numItems = items.length;
  const numPacked = items.filter((i) => i.packed).length;

  return (
    <footer className="stats">
      <em>
        {" "}
        You Have {numItems} item in your list, and you packed {numPacked}{" "}
      </em>
    </footer>
  );
}

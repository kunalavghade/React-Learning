import { useState } from "react";
import Form from "./Form";
import Logo from "./Logo";
import Stats from "./Stats";
import PackList from "./PackedList";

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

  function clearlist() {
    const confirmed = window.confirm("Are You Sure to clear the list");
    if (confirmed) setItems([]);
  }

  return (
    <div className="app">
      <Logo />
      <Form addItem={addItem} key="form" />
      <PackList
        items={items}
        deleteItem={deleteItem}
        updateItem={updateItem}
        clearlist={clearlist}
        key="packlist"
      />
      <Stats items={items} />
    </div>
  );
}

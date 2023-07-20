export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em>You got no task's try adding some !! 🛒</em>
      </p>
    );
  const numItems = items.length;
  const numPacked = items.filter((i) => i.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You catched up everything !!"
          : `You Have ${numItems} item in your list, and you packed ${numPacked} ($
        ${percentage}%)`}
      </em>
    </footer>
  );
}

function Part({ parts }) {
  return (
    <div>
      <h4>Parts</h4>
      <ul>
        {parts.map((p, i) => (
          <li key={i}>📌 {p.name} ({p.exercises})</li>
        ))}
      </ul>
    </div>
  );
}

export default Part;
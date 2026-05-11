function Total({ parts }) {
  const total = parts.reduce((sum, p) => sum + p.exercises, 0);

  return (
    <h3 style={{ color: "#27ae60" }}>
      Total: {total} exercises
    </h3>
  );
}

export default Total;
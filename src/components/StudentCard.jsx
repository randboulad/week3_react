function StudentCard(props) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        width: "280px"
      }}
    >
      <h2 style={{ color: "#2c3e50" }}>🎓 Student Card</h2>

      <p><b>Name:</b> {props.name}</p>
      <p><b>Major:</b> {props.major}</p>

      <h4>Skills:</h4>
      <ul>
        {props.skills.map((skill, index) => (
          <li key={index}>✔ {skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default StudentCard;
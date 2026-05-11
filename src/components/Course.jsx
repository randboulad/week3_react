import Part from "./Part";
import Total from "./Total";

function Course() {
  const parts = [
    { name: "Components", exercises: 10 },
    { name: "Props", exercises: 7 },
    { name: "State", exercises: 14 },
  ];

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
      <h2>📘 React Course</h2>

      <Part parts={parts} />
      <Total parts={parts} />
    </div>
  );
}

export default Course;
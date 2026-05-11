import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import Course from "./components/Course";

function App() {
  return (
    <div style={{ fontFamily: "Arial", background: "#f4f6f8", minHeight: "100vh" }}>
      <Header />

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        <StudentCard
          name="Rand Boulad"
          major="Computer Engineering"
          skills={["React", "JavaScript", "Problem Solving"]}
        />

        <Course />
      </div>
    </div>
  );
}

export default App;
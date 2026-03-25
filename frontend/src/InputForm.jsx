import { useEffect, useState } from "react";
import axios from "axios";

const InputForm = () => {
  const [std, setStd] = useState([]);

  const fetchData = async () => {
    let res = await axios.get("http://localhost:3000/all");
    setStd(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);
    let StudentObj = {};
    for (let [key, value] of formData.entries()) {
      StudentObj[key] = value;
    }

    await axios.post("http://localhost:3000/add", StudentObj);
    e.target.reset();
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Student Entry Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="studentName"
          type="text"
          placeholder="Enter name"
          required
        />
        <input
          name="collegeName"
          type="text"
          placeholder="Enter college"
          required
        />
        <input
          name="r1Marks"
          type="number"
          placeholder="Round 1 (0-10)"
          min="0"
          max="10"
          step="0.1"
          required
        />
        <input
          name="r2Marks"
          type="number"
          placeholder="Round 2 (0-10)"
          min="0"
          max="10"
          step="0.1"
          required
        />
        <input
          name="r3Marks"
          type="number"
          placeholder="Round 3 (0-10)"
          min="0"
          max="10"
          step="0.1"
          required
        />
        <input
          name="techRoundMarks"
          type="number"
          placeholder="Tech Round (0-20)"
          min="0"
          max="20"
          step="0.1"
          required
        />
        <button type="submit">Save Student</button>
      </form>

      <h2>All Candidates</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Student Name</th>
            <th>College</th>
            <th>R1</th>
            <th>R2</th>
            <th>R3</th>
            <th>Tech</th>
            <th>Total</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {std.map((s) => (
            <tr
              key={s._id}
              style={{ color: s.result === "Selected" ? "green" : "red" }}
            >
              <td>{s.rank}</td>
              <td>{s.studentName}</td>
              <td>{s.collegeName}</td>
              <td>{s.r1Marks}</td>
              <td>{s.r2Marks}</td>
              <td>{s.r3Marks}</td>
              <td>{s.techRoundMarks}</td>
              <td>{s.totalMarks}</td>
              <td>{s.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default InputForm;

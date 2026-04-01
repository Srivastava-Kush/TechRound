import mongoose from "mongoose";
import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("DB connected"));

const studentSchema = mongoose.Schema({
  studentName: { type: String, maxlength: 30 },
  collegeName: { type: String, maxlength: 50 },
  r1Marks: { type: Number, min: 0, max: 10 },
  r2Marks: { type: Number, min: 0, max: 10 },
  r3Marks: { type: Number, min: 0, max: 10 },
  techRoundMarks: { type: Number, min: 0, max: 20 },
  totalMarks: { type: Number, min: 0, max: 50 },
  result: { type: String, enum: ["Selected", "Rejected"] },
  rank: { type: Number },
});

const Student = mongoose.model("Student", studentSchema);

async function recalculateRanks() {
  const students = await Student.find().sort({ totalMarks: -1 });

  let rank = 1;
  let temp = 1;
  for (let i = 0; i < students.length; i++) {
    if (i > 0 && students[i].totalMarks < students[i - 1].totalMarks) {
      temp++;
      rank = temp;
    }
    students[i].rank = rank;
    await students[i].save();
  }
}

app.post("/add", async (req, res) => {
  let { studentName, collegeName, r1Marks, r2Marks, r3Marks, techRoundMarks } =
    req.body;

  r1Marks = parseFloat(r1Marks);
  r2Marks = parseFloat(r2Marks);
  r3Marks = parseFloat(r3Marks);
  techRoundMarks = parseFloat(techRoundMarks);

  const totalMarks = r1Marks + r2Marks + r3Marks + techRoundMarks;
  const result = totalMarks >= 35 ? "Selected" : "Rejected";

  const student = new Student({
    studentName,
    collegeName,
    r1Marks,
    r2Marks,
    r3Marks,
    techRoundMarks,
    totalMarks,
    result,
  });

  await student.save();

  await recalculateRanks();

  res.json(student);
});

app.get("/all", async (req, res) => {
  try {
    const stds = await Student.find().sort({ rank: 1 });
    res.json(stds);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(3000, () => console.log("Server is live on port 3000"));

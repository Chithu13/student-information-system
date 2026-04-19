import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Student from "./models/Student.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("MongoDB Connected"));

/* ADD STUDENT */
app.post("/addStudent", async (req, res) => {
  try {
    const { name, phone, subjects } = req.body;

    const last = await Student.findOne().sort({ ackCounter: -1 });
    const counter = last ? last.ackCounter + 1 : 10000;

    const namePart =
      name.length >= 5
        ? name.substring(2, 5).toUpperCase()
        : name.toUpperCase();

    const phonePart =
      phone.length >= 6 ? phone.substring(4, 6) : phone;

    const ackNo = `${namePart}${phonePart}${counter}`;

    const totalMarks = subjects.reduce(
      (sum, s) => sum + Number(s.marks || 0),
      0
    );

    const averageMarks =
      subjects.length > 0 ? totalMarks / subjects.length : 0;

    const student = new Student({
      ...req.body,
      totalMarks,
      averageMarks,
      ackNo,
      ackCounter: counter
    });

    await student.save();

    res.json({ ackNo });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

/* GET STUDENT */
app.post("/getStudent", async (req, res) => {
  const { ackNo, phone } = req.body;

  const student = await Student.findOne({ ackNo, phone });

  if (student) res.json(student);
  else res.status(404).send("Not Found");
});

app.listen(5000, () => console.log("Server running on port 5000"));
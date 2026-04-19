import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String,

  district: String,
  taluk: String,
  village: String,

  subjects: [
    {
      subject: String,
      marks: Number,
      remark: String
    }
  ],

  totalMarks: Number,
  averageMarks: Number,

  ackNo: String,
  ackCounter: Number
});

export default mongoose.model("Student", studentSchema);
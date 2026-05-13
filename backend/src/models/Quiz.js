import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({
  title: String,
  questions: Array,
}, { timestamps: true });

export default mongoose.model("Quiz", quizSchema);
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let students = [];

app.post("/register", (req, res) => {
  const { name, email, phone, department, password } = req.body;

  const newStudent = {
    id: Date.now(),
    name,
    email,
    phone,
    department,
    password
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student Registered Successfully!"
  });
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const Student = require('../models/Student');

exports.getStudents = async (req, res) => {
    const students = await Student.find();
    res.json(students);
};

exports.addStudent = async (req, res) => {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.json(newStudent);
};
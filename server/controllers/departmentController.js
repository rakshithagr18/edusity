const Department = require('../models/Department');

exports.getDepartments = async (req, res) => {
    const departments = await Department.find();
    res.json(departments);
};

exports.addDepartment = async (req, res) => {
    const newDepartment = new Department(req.body);
    await newDepartment.save();
    res.json(newDepartment);
};
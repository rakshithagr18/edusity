const express = require('express');
const router = express.Router();
const Course = require('../models/Course'); // ✅ Ensure correct case (matches your file structure)

// ✅ GET all courses
router.get('/', async (req, res) => {
    try {
        const courses = await Course.find();
        res.status(200).json(courses);
    } catch (err) {
        console.error('❌ Error fetching courses:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch courses',
            error: err.message,
        });
    }
});

// ✅ POST - Add a new course
router.post('/', async (req, res) => {
    try {
        const { title, description, category } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: 'Title and description are required',
            });
        }

        // Check for duplicates (optional)
        const existingCourse = await Course.findOne({ title });
        if (existingCourse) {
            return res.status(400).json({
                success: false,
                message: 'A course with this title already exists',
            });
        }

        const newCourse = new Course({ title, description, category });
        const savedCourse = await newCourse.save();

        res.status(201).json({
            success: true,
            message: 'Course added successfully',
            course: savedCourse,
        });
    } catch (err) {
        console.error('❌ Error adding course:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to add course',
            error: err.message,
        });
    }
});

// ✅ DELETE - Remove a course by ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCourse = await Course.findByIdAndDelete(id);

        if (!deletedCourse) {
            return res.status(404).json({
                success: false,
                message: 'Course not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course deleted successfully',
        });
    } catch (err) {
        console.error('❌ Error deleting course:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to delete course',
            error: err.message,
        });
    }
});

module.exports = router;

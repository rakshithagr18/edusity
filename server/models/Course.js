const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Course title is required'],
            trim: true,
            unique: true, // Ensures no duplicate course titles
        },
        description: {
            type: String,
            required: [true, 'Course description is required'],
            trim: true,
        },
        category: {
            type: String,
            enum: [
                'General',
                'Computer Science',
                'Business Administration',
                'Mechanical Engineering',
            ],
            default: 'General',
        },
    },
    {
        timestamps: true, // Automatically adds createdAt & updatedAt
        versionKey: false, // Removes the __v field (optional cleanup)
    }
);

// Ensure unique index works properly (especially if modified later)
courseSchema.index({ title: 1 }, { unique: true });

module.exports = mongoose.model('Course', courseSchema);

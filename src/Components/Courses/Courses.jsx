import React, { useState, useEffect, useRef } from "react";

const CoursesDropdown = () => {
    const [courses, setCourses] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);

    // Fetch courses from backend
    useEffect(() => {
        fetch("http://localhost:5000/api/courses")
            .then((res) => res.json())
            .then((data) => setCourses(data))
            .catch((err) => console.error(err));
    }, []);

    // Filter courses based on search input
    const filteredCourses = searchTerm
        ? courses.filter((course) =>
            course.title.toLowerCase().includes(searchTerm.toLowerCase())
        )
        : courses;

    // Close dropdown if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelectCourse = (course) => {
        setSearchTerm(course.title);
        setShowDropdown(false);
    };

    const handleEnroll = (course) => {
        alert(`You have enrolled in ${course.title}!`);
        setShowDropdown(false);
    };

    return (
        <div className="flex justify-center items-start min-h-screen bg-gray-50 px-4 pt-20">
            <div className="w-full md:w-1/2 relative" ref={dropdownRef}>
                {/* Search box */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setShowDropdown(true);
                        }}
                        onFocus={() => setShowDropdown(true)}
                        className="w-full pr-10 pl-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {/* Dropdown arrow inside input */}
                    <span
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                        onClick={() => setShowDropdown(!showDropdown)}
                    >
                        ▼
                    </span>
                </div>

                {/* Dropdown list */}
                {showDropdown && (
                    <ul className="absolute z-20 w-full max-h-64 overflow-y-auto mt-1 bg-white border border-gray-300 rounded shadow-lg">
                        {filteredCourses.length > 0 ? (
                            filteredCourses.map((course) => (
                                <li
                                    key={course._id}
                                    className="px-4 py-3 hover:bg-blue-50 cursor-pointer"
                                >
                                    <div
                                        onClick={() => handleSelectCourse(course)}
                                        className="cursor-pointer"
                                    >
                                        <div className="font-semibold">{course.title}</div>
                                        <div className="text-gray-500 text-sm">{course.description}</div>
                                        <div className="text-gray-400 text-xs mt-1">
                                            Category: {course.category || "General"}
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleEnroll(course)}
                                        className="mt-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors text-sm"
                                    >
                                        Enroll Now
                                    </button>
                                </li>
                            ))
                        ) : (
                            <li className="px-4 py-2 text-gray-500 text-sm">No courses found.</li>
                        )}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default CoursesDropdown;

import React, { useState, useEffect } from "react";

const Courses = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/courses") // your backend API
            .then(res => res.json())
            .then(data => setCourses(data))
            .catch(err => console.error("Error fetching courses:", err));
    }, []);

    return (
        <section className="my-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold">Our Courses</h2>
                <p className="text-gray-600">Explore the courses we offer</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.length === 0 ? (
                    <p className="col-span-full text-center text-gray-500">
                        No courses available.
                    </p>
                ) : (
                    courses.map(course => (
                        <div
                            key={course._id}
                            className="p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition-shadow"
                        >
                            <h3 className="text-xl font-semibold mb-2">{course.name}</h3>
                            <p className="text-gray-700">{course.description}</p>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
};

export default Courses;
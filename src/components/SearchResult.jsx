

function SearchResult({ course }) {
    return (
        <div className="search-result border p-4 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="course-title text-xl font-bold mb-2">{course.courseId} - {course.title}</h2>
            <p className="course-instructor text-gray-700 mb-1">Instructor: {course.instructor}</p>
            <p className="course-duration text-gray-700 mb-1">Duration: {course.duration}</p>
            <p className="course-rating text-gray-700 mb-1">Rating: {course.rating}</p>
            <p className="course-category text-gray-700 mb-1">Category: {course.category}</p>
            <p className="course-price text-gray-700 mb-1">Price: {course.price}</p>
            <p className="course-enrolled text-gray-700 mb-1">Enrolled: {course.enrolled}</p>
        </div>
    );
}

export default SearchResult;
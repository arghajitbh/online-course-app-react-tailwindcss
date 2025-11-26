import React, { useEffect, useState } from "react";
import SearchResult from "./SearchResult";


function CourseContainer({ courses }) {
    const coursesPerPage = 10;
    const [filteredAndSortedCourses, setFilteredAndSortedCourses] = useState(courses);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("");

    useEffect(() => {
        // Reset to page 1 when filter or sort changes
        setCurrentPage(1); 

        let processedCourses = [...courses];

        // Apply search filter
        if (searchTerm) {
            processedCourses = processedCourses.filter(course =>
                course.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Apply sorting
        if (sortBy === "price") {
            processedCourses.sort((a, b) => parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', '')));
        } else if (sortBy === "rating") {
            processedCourses.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "duration") {
            processedCourses.sort((a, b) => parseFloat(b.duration.replace('hours', '')) - parseFloat(a.duration.replace('hours', '')));
        }

        console.log('DEBUG:', processedCourses);

        setFilteredAndSortedCourses(processedCourses);
    }, [courses, searchTerm, sortBy]);

    // Calculate pagination values
    const totalPages = Math.ceil(filteredAndSortedCourses.length / coursesPerPage);
    const indexOfLastCourse = currentPage * coursesPerPage;
    const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
    const currentCourses = filteredAndSortedCourses.slice(indexOfFirstCourse, indexOfLastCourse);

    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const cangoNext = currentPage < totalPages;
    const cangoPrev = currentPage > 1;

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleSortChange = (event) => {
        setSortBy(event.target.value);
    }



    return (
        <div className="course-container w-md md:w-3/4 lg:w-2/3 p-4">
            <div className="filter-bar flex justify-between items-center mb-4">
                <input type="text" onChange={handleSearchChange} placeholder="Search courses..." className="search-input border p-2 rounded-lg w-2/3" />
                <select className="sort-dropdown border p-2 rounded-lg w-1/4" onChange={handleSortChange}>
                    <option value=''></option>
                    <option value="price">Sort by Price</option>
                    <option value="rating">Sort by Rating</option>
                    <option value="duration">Sort by Duration</option>
                </select>
            </div>
            {!filteredAndSortedCourses.length && <div className="no-results text-center text-gray-500">No courses found.</div>}
            <div className="course-list grid grid-cols-1 gap-4">
                {currentCourses.map(course => (
                    <SearchResult key={course.id+course.title} course={course} />
                ))}
            </div>
            <div className="pagination-bar flex justify-center items-center mt-4">
                <button 
                    onClick={() => cangoPrev && paginate(currentPage - 1)} 
                    disabled={!cangoPrev}
                    className={`prev-page px-4 py-2 rounded-lg transition mr-2 ${cangoPrev ? 'bg-gray-300 text-gray-700 hover:bg-gray-400' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                    Previous
                </button>
                {pageNumbers.map(number => (
                    <span 
                        key={number} 
                        onClick={() => paginate(number)} 
                        className={`page-number px-4 py-2 mx-1 rounded-lg cursor-pointer ${currentPage === number ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                        {number}
                    </span>
                ))}
                <button 
                    onClick={() => cangoNext && paginate(currentPage + 1)} 
                    disabled={!cangoNext}
                    className={`next-page px-4 py-2 rounded-lg transition ml-2 ${cangoNext ? 'bg-gray-300 text-gray-700 hover:bg-gray-400' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                    Next
                </button>
            </div>


        </div>
    );
}

export default CourseContainer;
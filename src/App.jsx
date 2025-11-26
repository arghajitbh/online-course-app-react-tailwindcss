import './App.css'
import { useEffect, useState } from 'react'
import CourseContainer from './components/CourseContainer.jsx'
import SignUp from './components/SignUp.jsx'
import Navbar from './components/Navbar.jsx'

function App() {

  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);


  const handleLoadCourses = async () => {

    setLoading(true);
    const response = await fetch('./courses.json');
    const data = await response.json();
    setCourses(data);
    setLoading(false);

  }

  return (
    
    <div className="App min-h-screen flex flex-col items-center justify-center w-full">
      <Navbar openSignUpModal={() => setIsSignUpModalOpen(true)} />
      {isSignUpModalOpen && <SignUp closeSignUpModal={() => setIsSignUpModalOpen(false)} />}
      <h1 className='text-3xl font-bold underline'>Online Course Library</h1>
      <p className='mt-2 text-lg'>Browse and find your next course!</p>
      <button onClick={handleLoadCourses} className='mt-5 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition'>Load Courses</button>
      
      {loading && <p>Loading courses...</p>}
      {courses && <CourseContainer courses={courses} />}
    </div>
  )
}

export default App

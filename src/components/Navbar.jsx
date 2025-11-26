// src/components/Navbar.jsx
// A simple responsive navigation bar component using React and Tailwind CSS.


function Navbar({ openSignUpModal }) {
  return (
    <nav className="navbar w-full top-0 left-0 border fixed border-default max-w-screen w-full flex justify-between items-center px-4 py-2">
        <div className="navbar-start w-full">
            <a className="text-xl" href="/">MyApp</a>
        </div>
        <div className="navbar-center w-full">
            <ul className="flex space-x-4 justify-center">
                <li><a href="/about" className="hover:underline">About</a></li>
                <li><a href="/services" className="hover:underline">Services</a></li>
                <li><a href="/contact" className="hover:underline">Contact</a></li>
            </ul>
        </div>
        <div className="navbar-end w-full flex justify-end">
            <button onClick={openSignUpModal} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">Sign Up</button>
        </div>
    </nav>
  );
}

export default Navbar;
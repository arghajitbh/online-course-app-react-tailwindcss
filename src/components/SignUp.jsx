


function SignUp({ closeSignUpModal }) {

  return (
    <div id="signupModal" tabIndex={-1} className="fixed inset-0 flex items-center justify-center bg-gray-100 shadow-lg bg-opacity-50 ">
        <div className="bg-white p-6 rounded shadow-md w-96">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h2 className="text-xl font-semibold">Sign Up Form</h2>
                <button type="button" class="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center" onClick={() => closeSignUpModal()}>
                    <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 17.94 6M18 18 6.06 6"/></svg>
                    <span class="sr-only">Close modal</span>
                </button>
            </div>
            {/* Modal Body */}
            <div>
                <form className="group" noValidate>
                    <label htmlFor="fullName">Full Name:</label>
                    <input type="text" id="fullName" name="fullName" className="peer w-full p-2 border rounded invalid:[&:not(:placeholder-shown):not(:focus)]:border-red-500" pattern=".{3,}" required/>
                    <span className="mt-0 hidden text-sm text-red-500 peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
                        Please enter a valid Name
                    </span>
                    <label htmlFor="phoneNumber" className="block mt-4">Phone Number:</label>
                    <input type="tel" id="phoneNumber" name="phoneNumber" className="peer w-full p-2 border rounded invalid:[&:not(:placeholder-shown):not(:focus)]:border-red-500" pattern="[0-9]{10}" required/>
                    <span className="mt-0 hidden text-sm text-red-500 peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
                        Please enter a valid Phone Number
                    </span>
                    <label htmlFor="email" className="block mt-4">EMail:</label>
                    <input type="email" id="email" name="email" className="peer w-full p-2 border rounded invalid:[&:not(:placeholder-shown):not(:focus)]:border-red-500" pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$" required />
                    <span className="mt-0 hidden text-sm text-red-500 peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
                        Please enter a valid email address
                    </span>
                    <label htmlFor="password" className="block mt-4">Password:</label>
                    <input type="password" id="password" name="password" className="peer w-full p-2 border rounded invalid:[&:not(:placeholder-shown):not(:focus)]:border-red-500" pattern=".{7,}" required />
                    <span className="mt-0 hidden text-sm text-red-500 peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
                        Please enter a valid Password
                    </span>
                    <button type="submit" className="w-full bg-blue-500 text-white my-4 p-2 rounded group-invalid:pointer-events-none group-invalid:opacity-30">Sign Up</button>
                </form>
            </div>
        </div>
    </div>
  );
}

export default SignUp;
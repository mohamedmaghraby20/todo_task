function Navbar() {
  return (
    <div className="flex flex-col items-start section-margin">

      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="bg-blue-600 rounded-lg p-2">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <h1 className="text-header text-md ">Todo Task</h1>
      </div>
    </div>
  );
}
export default Navbar;

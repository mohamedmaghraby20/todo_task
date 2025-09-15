
function TodoError({ error, clearError }) {
  return (
    <div>
      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex justify-between items-center">
            <p className="text-red-600">{error}</p>
            <button onClick={clearError} className="text-red-400 hover:text-red-600">
              X
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default TodoError;

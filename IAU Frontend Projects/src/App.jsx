import { useState } from "react";

function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const showAlert = (e) => {
    e.preventDefault();
    alert(`Full Name: ${firstName} ${lastName}`);
    setFirstName("");
    setLastName("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-80">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Enter Your Name
        </h1>

        <input
          type="text"
          value={firstName}
          placeholder="Enter Your First Name"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 "
          onChange={(e) => setFirstName(e.target.value)}
        />

        <input
          type="text"
          value={lastName}
          placeholder="Enter Your Last Name"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 "
          onChange={(e) => setLastName(e.target.value)}
        />

        <button
          onClick={showAlert}
          className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg "
        >
          Show Name
        </button>
      </div>
    </div>
  );
}

export default App;

import React from 'react';

export default function App() {
  const student = {
    name: "Rajnish Kumar Ranjan",
    regNo: "2500032608",
    department: "Computer Science & Engineering",
  };

  const subjects = [
    { name: "Mathematics for AI", attendance: 95 },
    { name: "Language Skills", attendance: 75 },
    { name: "DSA", attendance: 72 },
    { name: "DDCA", attendance: 65 },
    { name: "FEDFUI", attendance: 78 },
  ];

  const getAttendanceColor = (percentage) => {
    if (percentage >= 75) return "bg-green-500 text-white";
    if (percentage >= 60) return "bg-yellow-400 text-gray-800";
    return "bg-red-500 text-white";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
     
      <header className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold text-gray-800">{student.name}</h1>
          <p className="text-gray-600">Reg No: {student.regNo}</p>
        </div>
        <div className="text-center md:text-right">
          <span className="inline-block bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full font-medium">
            {student.department}
          </span>
        </div>
      </header>

      <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center md:text-left">
        Attendance Overview
      </h2>

     
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${getAttendanceColor(
              subject.attendance
            )}`}
          >
            <h3 className="text-lg font-bold mb-2">{subject.name}</h3>
            <p className="text-4xl font-semibold">{subject.attendance}%</p>
            <p className="text-sm opacity-90 mt-2">
              {subject.attendance >= 75
                ? "Excellent"
                : subject.attendance >= 60
                ? "Needs Improvement"
                : "At Risk"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
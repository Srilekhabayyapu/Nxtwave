import React, { useEffect, useState } from "react";

function AdminPanel() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/appointments")
      .then((res) => res.json())
      .then((data) => {
        setAppointments(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch appointments");
        setLoading(false);
      });
  }, []);

  if (loading)
    return <p className="text-center mt-10">Loading appointments...</p>;

  if (error)
    return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-6">
        Admin Panel - Appointments
      </h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="py-2 px-4 text-left">Patient Name</th>
              <th className="py-2 px-4 text-left">Age</th>
              <th className="py-2 px-4 text-left">Gender</th>
              <th className="py-2 px-4 text-left">Appointment Date</th>
              <th className="py-2 px-4 text-left">Dentist Name</th>
              <th className="py-2 px-4 text-left">Clinic Name</th>
            </tr>
          </thead>

          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-4 text-gray-500"
                >
                  No appointments found
                </td>
              </tr>
            ) : (
              appointments.map((a, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-100"
                >
                  <td className="py-2 px-4">{a.patientName}</td>
                  <td className="py-2 px-4">{a.age}</td>
                  <td className="py-2 px-4">{a.gender}</td>
                  <td className="py-2 px-4">{a.date}</td>
                  <td className="py-2 px-4">{a.dentistName}</td>
                  <td className="py-2 px-4">{a.clinicName}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminPanel;
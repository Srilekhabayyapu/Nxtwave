import React, { useEffect, useState } from "react";
import BookAppointment from "./BookAppointment";

function DentistList() {
  const [dentists, setDentists] = useState([]);
  const [selectedDentist, setSelectedDentist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/dentists")
      .then(res => res.json())
      .then(data => {
        setDentists(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-10">Loading dentists...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-6">
        Find Your Dentist
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {dentists.map((d) => (
          <div
            key={d._id}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition"
          >
            {/* Image */}
            <img
              src={d.photo || "https://via.placeholder.com/300"}
              alt={d.name}
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <h2 className="text-lg font-semibold">{d.name}</h2>

              <p className="text-gray-600 text-sm">
                {d.qualification}
              </p>

              <p className="text-sm mt-1">
                <span className="font-medium">Experience:</span> {d.experience} years
              </p>

              <p className="text-sm mt-1">
                <span className="font-medium">Clinic:</span> {d.clinicName}
              </p>

              <p className="text-sm mt-1 text-gray-600">
                {d.address}
              </p>

              <p className="text-sm mt-1 text-gray-500">
                📍 {d.location}
              </p>

              {/* Button */}
              <button
                onClick={() => setSelectedDentist(d)}
                className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedDentist && (
        <BookAppointment
          dentist={selectedDentist}
          onClose={() => setSelectedDentist(null)}
        />
      )}
    </div>
  );
}

export default DentistList;
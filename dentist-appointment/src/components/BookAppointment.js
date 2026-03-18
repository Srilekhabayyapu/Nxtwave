import React, { useState } from "react";

function BookAppointment({ dentist, onClose }) {
  const [form, setForm] = useState({
    patientName: "",
    age: "",
    gender: "",
    date: ""
  });

  const handleSubmit = async () => {
    try {
      await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          dentistName: dentist.name,
          clinicName: dentist.clinicName
        })
      });

      alert("Appointment booked successfully!");
      onClose();
    } catch (err) {
      alert("Error booking appointment");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-80">
        <h2 className="text-lg font-bold mb-4">
          Book with {dentist.name}
        </h2>

        <input
          className="w-full border p-2 mb-2"
          placeholder="Patient Name"
          onChange={(e) =>
            setForm({ ...form, patientName: e.target.value })
          }
        />

        <input
          className="w-full border p-2 mb-2"
          placeholder="Age"
          type="number"
          onChange={(e) =>
            setForm({ ...form, age: e.target.value })
          }
        />

        <select
          className="w-full border p-2 mb-2"
          onChange={(e) =>
            setForm({ ...form, gender: e.target.value })
          }
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          className="w-full border p-2 mb-2"
          type="date"
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-green-500 text-white py-2 rounded mt-2"
        >
          Confirm Booking
        </button>

        <button
          onClick={onClose}
          className="w-full mt-2 text-red-500"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default BookAppointment;
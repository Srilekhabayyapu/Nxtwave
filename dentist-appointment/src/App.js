import React from "react"
import {  Routes, Route } from "react-router-dom";
import DentistList from "./components/DentistList";
import BookAppointment from "./components/BookAppointment";
import AdminPanel from "./components/AdminPanel";

function App() {
  return (
      <Routes>
        <Route path="/" element={<DentistList />} />
        <Route path="/book" element={<BookAppointment />} />
        <Route path="/admin" element={<AdminPanel/>}/>
      </Routes>
  );
}

export default App;
import './App.css'

import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/sidebar";

import Dashboard from "./pages/dashboard";
import Production from "./pages/production";
import DDS from "./pages/DDS";
import ActionTracker from "./pages/ActionTracker";

function App() {

  return (

    <>
      <Sidebar />

      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route path="/production" element={<Production />} />

        <Route path="/dds" element={<DDS />} />

        <Route path="/action-tracker" element={<ActionTracker />} />

      </Routes>

    </>

  )

}

export default App

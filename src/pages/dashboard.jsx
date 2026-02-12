import React, { useState } from "react";
import "./dashboard.css";

const Dashboard = () => {

  const [selected, setSelected] = useState(null);

  const attendanceData = [
    { dept: "Assembly", A: 68, B: 64, C: 70 },
    { dept: "Welding", A: 66, B: 60, C: 63 },
    { dept: "Painting", A: 72, B: 67, C: 65 }
  ];

  const cards = [
    { title: "Plan vs Actual", type: "plan" },
    { title: "DDS FR %", type: "ddr" },
    { title: "Achievement %", type: "donutSingle", value: 67 },
    { title: "Shift Attendance Summary", type: "donutMulti" },
    { title: "Safety Score %", type: "donutSingle", value: 63 }
  ];

  const renderContent = (card) => {

    if (card.type === "plan") {
      return (
        <div className="mini-bar-chart">
          {[65, 72, 68, 74, 70, 66].map((val, i) => (
            <div key={i} className="bar" style={{ height: `${val}%` }} />
          ))}
        </div>
      );
    }

    if (card.type === "ddr") {
      return (
        <div className="mini-bar-chart">
          {[71, 42, 68, 44, 60, 68].map((val, i) => (
            <div key={i} className="bar" style={{ height: `${val}%` }} />
          ))}
        </div>
      );
    }

    if (card.type === "donutSingle") {
      return (
        <div className="single-donut">
          <div
            className="single-ring"
            style={{ "--value": card.value }}
          >
            <div className="single-center">
              <strong>{card.value}%</strong>
            </div>
          </div>
        </div>
      );
    }

    if (card.type === "donutMulti") {
      return (
        <div className="donut-container">
          {attendanceData.map((row, i) => {

            const overall = Math.round((row.A + row.B + row.C) / 3);

            return (
              <div key={i} className="donut-card">
                <div className="multi-ring">

                  <div className="ring ring-outer" style={{ "--value": row.A }} />
                  <div className="ring ring-middle" style={{ "--value": row.B }} />
                  <div className="ring ring-inner" style={{ "--value": row.C }} />

                  <div className="donut-center">
                    <strong>{overall}%</strong>
                    <span>{row.dept}</span>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, Josh</p>
      </div>

      <div className="dashboard-grid">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`card ${card.type === "donutMulti" ? "tall" : ""}`}
            onClick={() => setSelected(card)}
          >
            <h3>{card.title}</h3>
            {renderContent(card)}
          </div>
        ))}
      </div>

      {selected && (
  <div
    className="modal-overlay"
    onClick={() => setSelected(null)}   // close on outside click
  >
    <div
      className={`modal-large ${selected.type}`}
      onClick={(e) => e.stopPropagation()}  // prevent inside click closing
    >
      <button
        className="modal-close"
        onClick={() => setSelected(null)}
      >
        ×
      </button>

      <h2>{selected.title}</h2>

      <div className="modal-body">
        {renderContent(selected)}
      </div>

      {selected.type === "donutMulti" && (
        <div className="attendance-info">
          <h4>Shift Breakdown Explanation</h4>

          {attendanceData.map((row, i) => (
            <div key={i} className="attendance-row">
              <strong>{row.dept}</strong>
              <p>
                Shift A: {row.A}% | Shift B: {row.B}% | Shift C: {row.C}%
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
)}


    </div>
  );
};

export default Dashboard;

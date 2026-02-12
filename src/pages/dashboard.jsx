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
    { title: "DDS FR %", type: "dds" },
    { title: "Achievement %", type: "donutSingle", value: 67 },
    { title: "Shift Attendance Summary", type: "donutMulti" },
    { title: "Safety Score %", type: "donutSingle", value: 63 }
  ];

  const renderContent = (card, isModal = false) => {

    if (card.type === "plan") {
      return (
        <div className="mini-bar-chart">
          {[65, 72, 68, 74, 70, 66].map((val, i) => (
            <div key={i} className="bar" style={{ height: `${val}%` }}></div>
          ))}
        </div>
      );
    }

    if (card.type === "dds") {
      return (
        <div className="mini-bar-chart">
          {[52, 58, 63, 60, 55, 62].map((val, i) => (
            <div key={i} className="bar light" style={{ height: `${val}%` }}></div>
          ))}
        </div>
      );
    }

    /* SINGLE DONUT (Achievement / Safety) */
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

    /* MULTI DONUT */
    if (card.type === "donutMulti") {
      return (
        <div className="donut-container">
          {attendanceData.map((row, i) => {

            const overall = Math.round((row.A + row.B + row.C) / 3);

            return (
              <div key={i} className="donut-card">
                <div className="multi-ring">

                  <div className="ring ring-outer" style={{ "--value": row.A }}></div>
                  <div className="ring ring-middle" style={{ "--value": row.B }}></div>
                  <div className="ring ring-inner" style={{ "--value": row.C }}></div>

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
        <div className="modal-overlay">
          <div className={`modal-large ${selected.type === "donutMulti" ? "large-attendance" : ""}`}>

            <button className="modal-close" onClick={() => setSelected(null)}>
              ×
            </button>

            <h2>{selected.title}</h2>

            {renderContent(selected, true)}

            {/* Extra Explanation for Shift Attendance */}
            {selected.type === "donutMulti" && (
              <div className="attendance-info">

                <h4>Shift Breakdown Explanation</h4>

                {attendanceData.map((row, i) => (
                  <div key={i} className="attendance-row">
                    <strong>{row.dept}</strong>
                    <p>
                      Shift A: {row.A}% &nbsp; | &nbsp;
                      Shift B: {row.B}% &nbsp; | &nbsp;
                      Shift C: {row.C}%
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

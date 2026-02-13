import React, { useState } from "react";
import "./DDS.css";

const DDS = () => {

  const totalInspectionQty = "xxxx";

  /* =========================
     DATE STATE
  ========================== */

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  /* =========================
     PLACEHOLDER DATA STRUCTURE
  ========================== */

  const sections = [
    {
      title: "SECTION_A (x%)",
      tables: [
        {
          name: "Table_A1",
          data: [
            { defect: "defect_1", qty: 5, fr: "x %", stage: "Stage_A", location: "Loc_1" },
            { defect: "defect_2", qty: 3, fr: "y %", stage: "Stage_A", location: "Loc_2" },
            { defect: "defect_3", qty: 2, fr: "z %", stage: "Stage_A", location: "Loc_3" },
          ]
        },
        {
          name: "Table_A2",
          data: [
            { defect: "defect_4", qty: 4, fr: "x %", stage: "Stage_B", location: "Loc_1" },
            { defect: "defect_5", qty: 6, fr: "y %", stage: "Stage_B", location: "Loc_2" },
            { defect: "defect_6", qty: 1, fr: "z %", stage: "Stage_B", location: "Loc_3" },
          ]
        }
      ]
    },
    {
      title: "SECTION_B (x%)",
      tables: [
        {
          name: "Table_B1",
          data: [
            { defect: "defect_7", qty: 8, fr: "x %", stage: "Stage_C", location: "Loc_1" },
            { defect: "defect_8", qty: 5, fr: "y %", stage: "Stage_C", location: "Loc_2" },
            { defect: "defect_9", qty: 2, fr: "z %", stage: "Stage_C", location: "Loc_3" },
          ]
        },
        {
          name: "Table_B2",
          data: [
            { defect: "defect_10", qty: 7, fr: "x %", stage: "Stage_D", location: "Loc_1" },
            { defect: "defect_11", qty: 3, fr: "y %", stage: "Stage_D", location: "Loc_2" },
            { defect: "defect_12", qty: 4, fr: "z %", stage: "Stage_D", location: "Loc_3" },
          ]
        }
      ]
    },
    {
      title: "SECTION_C (x%)",
      tables: [
        {
          name: "Table_C1",
          data: [
            { defect: "defect_13", qty: 2, fr: "x %", stage: "Stage_E", location: "Line_1" },
            { defect: "defect_14", qty: 3, fr: "y %", stage: "Stage_E", location: "Line_2" },
          ]
        },
        {
          name: "Table_C2",
          data: [
            { defect: "defect_15", qty: 1, fr: "x %", stage: "Stage_F", location: "Line_1" },
            { defect: "defect_16", qty: 4, fr: "y %", stage: "Stage_F", location: "Line_2" },
          ]
        }
      ]
    }
  ];

  /* =========================
     FLATTEN DATA FOR MODAL NAVIGATION
  ========================== */

  const allData = sections.flatMap(section =>
    section.tables.flatMap(table =>
      table.data.map(row => ({
        ...row,
        section: section.title,
        table: table.name
      }))
    )
  );

  const [currentIndex, setCurrentIndex] = useState(null);

  const selectedRow =
    currentIndex !== null ? allData[currentIndex] : null;

  const openModal = (row) => {
    const index = allData.findIndex(
      item =>
        item.defect === row.defect &&
        item.stage === row.stage &&
        item.location === row.location
    );
    setCurrentIndex(index);
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goNext = () => {
    if (currentIndex < allData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  /* =========================
     TABLE RENDER
  ========================== */

  const renderTable = (table) => (
    <div className="excel-table-wrapper" key={table.name}>
      <div className="excel-table-title">{table.name}</div>

      <table className="excel-table">
        <thead>
          <tr>
            <th>Defect</th>
            <th>Qty</th>
            <th>FR%</th>
          </tr>
        </thead>

        <tbody>
          {table.data.map((row, index) => (
            <tr key={index} onClick={() => openModal(row)}>
              <td>{row.defect}</td>
              <td>{row.qty}</td>
              <td>{row.fr}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  /* =========================
     UI
  ========================== */

  return (
    <div className="dds">
      <div className="dds-container">

        <div className="page-title">
          DDS Summary
        </div>

        {/* DATE PICKER ADDED */}
        <div className="dds-date-bar">
          <label className="dds-date-label">Date:</label>
          <input
            type="date"
            className="dds-date-input"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div className="dds-total">
          Total Inspection Quantity: {totalInspectionQty}
        </div>

        {sections.map((section) => (
          <div className="section" key={section.title}>

            <div className="section-header">
              {section.title}
            </div>

            <div className="table-grid">
              {section.tables.map(renderTable)}
            </div>

          </div>
        ))}

      </div>

      {/* =========================
         MODAL
      ========================== */}

      {selectedRow && (
        <div className="modal-overlay">
          <div className="modal-large">

            <button
              className="modal-close-x"
              onClick={() => setCurrentIndex(null)}
            >
              ×
            </button>

            <div className="modal-image">
              <div className="image-placeholder">
                Image Placeholder
              </div>
            </div>

            <div className="modal-content">
              <p><strong>Section:</strong> {selectedRow.section}</p>
              <p><strong>Table:</strong> {selectedRow.table}</p>
              <p><strong>Defect:</strong> {selectedRow.defect}</p>
              <p><strong>Stage:</strong> {selectedRow.stage}</p>
              <p><strong>Location:</strong> {selectedRow.location}</p>
              <p><strong>Qty:</strong> {selectedRow.qty}</p>
              <p><strong>FR%:</strong> {selectedRow.fr}</p>

              <p><strong>RCA:</strong></p>
              <p className="rca-text">
                Placeholder root cause analysis description.
              </p>
            </div>

            <button
              className="modal-nav prev"
              onClick={goPrev}
              disabled={currentIndex === 0}
            >
              ◀
            </button>

            <button
              className="modal-nav next"
              onClick={goNext}
              disabled={currentIndex === allData.length - 1}
            >
              ▶
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default DDS;

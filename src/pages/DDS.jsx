import React, { useState } from "react";
import "./DDS.css";

const DDS = () => {

  const totalInspectionQty = 1923;

  /* =========================
     DATA STRUCTURE (Excel Style)
  ========================== */

  const sections = [
    {
      title: "BAND (1%)",
      tables: [
        {
          name: "IPQC-24",
          data: [
            { defect: "CG RT Chipping", qty: 2, fr: "0.10%", stage: "IPQC 24", location: "R1" },
            { defect: "MCH Concave Mark", qty: 2, fr: "0.10%", stage: "IPQC 24", location: "R2" },
            { defect: "Sidewall Dent", qty: 1, fr: "0.05%", stage: "IPQC 24", location: "R3" },
          ]
        },
        {
          name: "IPQC-27",
          data: [
            { defect: "MCH Scratch", qty: 5, fr: "0.29%", stage: "IPQC 27", location: "R1" },
            { defect: "Sidewall Dent", qty: 3, fr: "0.17%", stage: "IPQC 27", location: "R2" },
            { defect: "CG RT Chipping", qty: 1, fr: "0.06%", stage: "IPQC 27", location: "R3" },
          ]
        }
      ]
    },
    {
      title: "ANO (2%)",
      tables: [
        {
          name: "Ano QC",
          data: [
            { defect: "Sidewall Shiny Mark", qty: 10, fr: "1.0%", stage: "Ano QC", location: "R1,R2" },
            { defect: "CG RT Chipping", qty: 6, fr: "0.6%", stage: "Ano QC", location: "R2" },
            { defect: "Sidewall Dent", qty: 2, fr: "0.2%", stage: "Ano QC", location: "R3" },
          ]
        },
        {
          name: "VI QC",
          data: [
            { defect: "Sidewall Shiny Mark", qty: 8, fr: "0.77%", stage: "VI QC", location: "R1" },
            { defect: "Sidewall Dent", qty: 2, fr: "0.19%", stage: "VI QC", location: "R2" },
            { defect: "CG RT Chipping", qty: 1, fr: "0.10%", stage: "VI QC", location: "R3" },
          ]
        }
      ]
    },
    {
      title: "ASSEMBLY (2%)",
      tables: [
        {
          name: "ASSY QC",
          data: [
            { defect: "BG RT Chipping", qty: 3, fr: "0.53%", stage: "ASSY QC", location: "Line 1" },
            { defect: "CG RT Chipping", qty: 1, fr: "0.18%", stage: "ASSY QC", location: "Line 2" },
          ]
        },
        {
          name: "OQC",
          data: [
            { defect: "CG RT Chipping", qty: 3, fr: "0.67%", stage: "OQC", location: "Line 1" },
            { defect: "EDS Scratch", qty: 1, fr: "0.22%", stage: "OQC", location: "Line 2" },
          ]
        }
      ]
    }
  ];

  /* =========================
     FLATTEN ALL DATA FOR MODAL NAVIGATION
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
     RENDER TABLE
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
          MONZA | P1-Black(3R) | DDS Yield Summary (31-Jan)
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
         MODAL (UNCHANGED BEHAVIOR)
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
                Image Preview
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
                Root cause analysis details shown here.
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

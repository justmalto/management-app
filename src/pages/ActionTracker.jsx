import React, { useState, useMemo } from "react";
import "./ActionTracker.css";

const ActionTracker = () => {

  const originalData = [
  {
    risk: "H",
    defect: "SW Scratch & Dent",
    fr: 1.28,
    category: "Upstream & ANO",
    rca: "AML Color measurement creates scratch.",
    action: "Protection tape introduced.",
    dri: "Kalaivani",
    cp: "Closed"
  },
  {
    risk: "M",
    defect: "CGRT Chipping",
    fr: 1.14,
    category: "Upstream & ANO",
    rca: "Major defects in ALT processing.",
    action: "Temporary action aligned.",
    dri: "Subbu",
    cp: "Closed"
  },
  {
    risk: "L",
    defect: "SW Shiny Mark",
    fr: 0.43,
    category: "ANO",
    rca: "Machine contact adjusted.",
    action: "Pressure optimized.",
    dri: "Ajay",
    cp: "Closed"
  },
  {
    risk: "H",
    defect: "Paint Bubble Formation",
    fr: 1.56,
    category: "Painting",
    rca: "Moisture trapped during curing.",
    action: "Oven temperature recalibrated.",
    dri: "Ramesh",
    cp: "Open"
  },
  {
    risk: "M",
    defect: "Weld Porosity",
    fr: 0.98,
    category: "Welding",
    rca: "Improper shielding gas flow.",
    action: "Gas flow sensor replaced.",
    dri: "Vignesh",
    cp: "In Progress"
  },
  {
    risk: "L",
    defect: "Minor Packing Tear",
    fr: 0.32,
    category: "Packing",
    rca: "Manual handling damage.",
    action: "Reinforced packaging corners.",
    dri: "Meena",
    cp: "Closed"
  },
  {
    risk: "H",
    defect: "Calibration Drift",
    fr: 1.42,
    category: "Testing",
    rca: "Sensor misalignment.",
    action: "Calibration SOP revised.",
    dri: "Harish",
    cp: "Open"
  },
  {
    risk: "M",
    defect: "Surface Discoloration",
    fr: 0.76,
    category: "Heat Treatment",
    rca: "Overheating during process.",
    action: "Temperature limits enforced.",
    dri: "Pradeep",
    cp: "Closed"
  },
  {
    risk: "L",
    defect: "Label Misalignment",
    fr: 0.28,
    category: "Dispatch",
    rca: "Printer alignment issue.",
    action: "Printer head recalibrated.",
    dri: "Sathya",
    cp: "Closed"
  },
  {
    risk: "H",
    defect: "Crack Near Joint",
    fr: 1.67,
    category: "Assembly",
    rca: "Improper torque setting.",
    action: "Torque wrench standardized.",
    dri: "Arun",
    cp: "In Progress"
  },
  {
    risk: "M",
    defect: "Tool Wear Mark",
    fr: 0.88,
    category: "Machining",
    rca: "Worn-out cutting tool.",
    action: "Tool life monitoring added.",
    dri: "Karthik",
    cp: "Closed"
  },
  {
    risk: "L",
    defect: "Dust Contamination",
    fr: 0.21,
    category: "Quality",
    rca: "Improper cleaning before inspection.",
    action: "Air blower installed.",
    dri: "Raji",
    cp: "Closed"
  },
  {
    risk: "H",
    defect: "Component Mismatch",
    fr: 1.34,
    category: "Sub Assembly",
    rca: "Incorrect bin labeling.",
    action: "Color-coded bins implemented.",
    dri: "Dinesh",
    cp: "Open"
  },
  {
    risk: "M",
    defect: "Improper Adhesion",
    fr: 0.95,
    category: "Painting",
    rca: "Surface cleaning insufficient.",
    action: "Pre-treatment process updated.",
    dri: "Senthil",
    cp: "In Progress"
  },
  {
    risk: "L",
    defect: "Minor Burr Formation",
    fr: 0.37,
    category: "Fabrication",
    rca: "Blade sharpness reduced.",
    action: "Blade replacement frequency increased.",
    dri: "Naveen",
    cp: "Closed"
  },
  {
    risk: "H",
    defect: "Electrical Short Issue",
    fr: 1.71,
    category: "Testing",
    rca: "Loose wiring in harness.",
    action: "Harness inspection checklist added.",
    dri: "Rahul",
    cp: "Open"
  },
  {
    risk: "M",
    defect: "Alignment Offset",
    fr: 0.84,
    category: "Assembly",
    rca: "Fixture positioning variation.",
    action: "Fixture locking system modified.",
    dri: "Mani",
    cp: "Closed"
  },
  {
    risk: "L",
    defect: "Surface Smudge",
    fr: 0.26,
    category: "Final Inspection",
    rca: "Operator handling issue.",
    action: "Glove usage mandated.",
    dri: "Priya",
    cp: "Closed"
  },
  {
    risk: "M",
    defect: "Incorrect Label Print",
    fr: 0.91,
    category: "Dispatch",
    rca: "Software configuration error.",
    action: "Software patch applied.",
    dri: "Suresh",
    cp: "In Progress"
  },
  {
    risk: "H",
    defect: "Seal Leakage",
    fr: 1.62,
    category: "Packing",
    rca: "Seal temperature variation.",
    action: "Sealing temperature automated.",
    dri: "Gopi",
    cp: "Open"
  }
];

  const [data, setData] = useState(originalData);
  const [selectedRow, setSelectedRow] = useState(null);

  const [search, setSearch] = useState("");
  const [filterRisk, setFilterRisk] = useState("ALL");
  const [sortBy, setSortBy] = useState("");

  /* FILTER + SEARCH + SORT */

  const processedData = useMemo(() => {

    let result = [...originalData];

    // SEARCH
    if (search) {
      result = result.filter(row =>
        row.defect.toLowerCase().includes(search.toLowerCase())
      );
    }

    // FILTER
    if (filterRisk !== "ALL") {
      result = result.filter(row => row.risk === filterRisk);
    }

    // SORT
    if (sortBy === "fr") {
      result.sort((a, b) => b.fr - a.fr);
    }

    if (sortBy === "defect") {
      result.sort((a, b) => a.defect.localeCompare(b.defect));
    }

    return result;

  }, [search, filterRisk, sortBy]);


  /* EXPORT CSV */

  const exportCSV = () => {

    const header = Object.keys(originalData[0]).join(",");

    const rows = processedData
      .map(obj => Object.values(obj).join(","))
      .join("\n");

    const csv = header + "\n" + rows;

    const blob = new Blob([csv], { type: "text/csv" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "action_tracker.csv";

    a.click();

  };


  const getRiskClass = (risk) => {

    if (risk === "H") return "risk-high";
    if (risk === "M") return "risk-med";
    return "risk-low";

  };


  return (
    <div className="action-tracker">


      {/* HEADER CONTROLS */}

      <div className="tracker-controls">

        <div className="left-controls">

          <input
            type="date"
            className="control"
          />

          <select
            className="control"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="fr">Failure Rate</option>
            <option value="defect">Defect Name</option>
          </select>

          <select
            className="control"
            onChange={(e) => setFilterRisk(e.target.value)}
          >
            <option value="ALL">Filter Risk</option>
            <option value="H">High</option>
            <option value="M">Medium</option>
            <option value="L">Low</option>
          </select>

          <input
            type="text"
            placeholder="Search defect..."
            className="control"
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>


        <button
          className="export-btn"
          onClick={exportCSV}
        >
          Export
        </button>

      </div>


      {/* TABLE */}

      <div className="tracker-table-container">

        <table className="tracker-table">

          <thead>
            <tr>
              <th>R</th>
              <th>Defect</th>
              <th>FR%</th>
              <th>Category</th>
              <th>Root Cause</th>
              <th>Action</th>
              <th>DRI</th>
              <th>CP</th>
            </tr>
          </thead>


          <tbody>

            {processedData.map((row, index) => (

              <tr key={index}
                onClick={() => setSelectedRow(row)}
              >

                <td className={getRiskClass(row.risk)}>
                  {row.risk}
                </td>

                <td>{row.defect}</td>

                <td>{row.fr}%</td>

                <td>{row.category}</td>

                <td>{row.rca}</td>

                <td>{row.action}</td>

                <td>{row.dri}</td>

                <td>{row.cp}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      {/* MODAL */}

      {selectedRow && (

        <div className="modal-overlay">

          <div className="modal-large">

            <button
              className="modal-close-x"
              onClick={() => setSelectedRow(null)}
            >
              ×
            </button>

            <h3>{selectedRow.defect}</h3>

            <p><strong>Risk:</strong> {selectedRow.risk}</p>

            <p><strong>Root Cause:</strong> {selectedRow.rca}</p>

            <p><strong>Action:</strong> {selectedRow.action}</p>

          </div>

        </div>

      )}

    </div>
  );
};

export default ActionTracker;

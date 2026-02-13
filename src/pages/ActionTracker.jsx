import React, { useState, useMemo } from "react";
import "./ActionTracker.css";

const ActionTracker = () => {

  /* =========================
     PLACEHOLDER DATA
  ========================== */

  const originalData = [
    {
      risk: "H",
      defect: "defect_1",
      fr: "x",
      category: "Category_A",
      rca: "Placeholder root cause description.",
      action: "Placeholder corrective action.",
      dri: "Person_A",
      cp: "Open"
    },
    {
      risk: "M",
      defect: "defect_2",
      fr: "xx",
      category: "Category_B",
      rca: "Placeholder root cause description.",
      action: "Placeholder corrective action.",
      dri: "Person_B",
      cp: "Closed"
    },
    {
      risk: "L",
      defect: "defect_3",
      fr: "x",
      category: "Category_C",
      rca: "Placeholder root cause description.",
      action: "Placeholder corrective action.",
      dri: "Person_C",
      cp: "In Progress"
    },

    /* FILLER ROWS */

    ...Array.from({ length: 17 }, (_, i) => ({
      risk: ["H", "M", "L"][i % 3],
      defect: `defect_${i + 4}`,
      fr: i % 2 === 0 ? "x" : "xx",
      category: `Category_${String.fromCharCode(68 + (i % 5))}`,
      rca: "Placeholder root cause description.",
      action: "Placeholder corrective action.",
      dri: `Person_${i + 4}`,
      cp: ["Open", "Closed", "In Progress"][i % 3]
    }))
  ];

  const [selectedRow, setSelectedRow] = useState(null);
  const [search, setSearch] = useState("");
  const [filterRisk, setFilterRisk] = useState("ALL");
  const [sortBy, setSortBy] = useState("");

  /* =========================
     FILTER + SEARCH + SORT
  ========================== */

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

    // SORT (string-safe sorting since FR is placeholder)
    if (sortBy === "defect") {
      result.sort((a, b) => a.defect.localeCompare(b.defect));
    }

    if (sortBy === "fr") {
      result.sort((a, b) => b.fr.localeCompare(a.fr));
    }

    return result;

  }, [search, filterRisk, sortBy]);


  /* =========================
     EXPORT CSV
  ========================== */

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
    a.download = "action_tracker_placeholder.csv";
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

          <input type="date" className="control" />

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

              <tr
                key={index}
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

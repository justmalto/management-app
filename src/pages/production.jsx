import React, { useState, useMemo } from "react";
import "./production.css";

/* Placeholder Data Generator */
const generateData = () => {
  return Array.from({ length: 30 }, (_, i) => ({
    process: `Process_${i + 1}`,
    plan: "xxx",
    actual: "xx",
    shiftA_plan: "x",
    shiftA_actual: "x",
    shiftB_plan: "x",
    shiftB_actual: "x",
    shiftC_plan: "x",
    shiftC_actual: "x",
  }));
};

const Production = () => {
  const originalData = useMemo(() => generateData(), []);

  const [sortBy, setSortBy] = useState("");
  const [filter, setFilter] = useState("all");

  /* Filter Logic */
  const processedData = useMemo(() => {
    let result = [...originalData];

    if (filter !== "all") {
      result = result.filter((row) => row.process === filter);
    }

    return result;
  }, [filter, originalData]);

  /* Placeholder Totals */
  const totals = {
    totalPlan: "xxxx",
    totalActual: "xxx",
    efficiency: "xx",
  };

  return (
    <div className="production">

      {/* Header Section */}
      <div className="production-header">
        <div className="left-controls">

          <input type="date" className="date-picker" />

          <select
            className="control-dropdown"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="process">Process Name</option>
            <option value="plan">Plan</option>
            <option value="actual">Actual</option>
            <option value="efficiency">Efficiency</option>
          </select>

          <select
            className="control-dropdown"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Processes</option>
            {originalData.map((row, index) => (
              <option key={index} value={row.process}>
                {row.process}
              </option>
            ))}
          </select>

        </div>

        <button className="export-btn">
          Export ⬆
        </button>
      </div>

      {/* Table Section */}
      <div className="table-container">
        <table className="production-table">

          <thead>
            <tr>
              <th>Process</th>
              <th>Plan</th>
              <th>Actual</th>
              <th>Efficiency %</th>
              <th colSpan="2">Shift A</th>
              <th colSpan="2">Shift B</th>
              <th colSpan="2">Shift C</th>
            </tr>
            <tr>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th>Plan</th>
              <th>Actual</th>
              <th>Plan</th>
              <th>Actual</th>
              <th>Plan</th>
              <th>Actual</th>
            </tr>
          </thead>

          <tbody>
            {processedData.map((row, index) => (
              <tr key={index}>
                <td>{row.process}</td>
                <td>{row.plan}</td>
                <td>{row.actual}</td>
                <td>xx%</td>
                <td>{row.shiftA_plan}</td>
                <td>{row.shiftA_actual}</td>
                <td>{row.shiftB_plan}</td>
                <td>{row.shiftB_actual}</td>
                <td>{row.shiftC_plan}</td>
                <td>{row.shiftC_actual}</td>
              </tr>
            ))}

            {/* Totals Row */}
            <tr className="total-row">
              <td>Total</td>
              <td>{totals.totalPlan}</td>
              <td>{totals.totalActual}</td>
              <td>{totals.efficiency}%</td>
              <td colSpan="6"></td>
            </tr>
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default Production;

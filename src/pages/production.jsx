import React, { useState, useMemo } from "react";
import "./production.css";

/* Generate Realistic Dummy Data */
const generateData = () => {
  const processes = [
    "Assembly Line 1",
    "Assembly Line 2",
    "Welding",
    "Painting",
    "Testing",
    "Quality Check",
    "Packing",
    "Dispatch",
    "Maintenance",
    "Inventory",
    "Sub Assembly A",
    "Sub Assembly B",
    "Final Inspection",
    "Calibration",
    "Logistics",
    "Machining",
    "Fabrication",
    "Heat Treatment",
    "Tool Room",
    "Stores"
  ];

  return processes.map((process) => {
    const plan = Math.floor(Math.random() * 120) + 80;
    const actual = plan - Math.floor(Math.random() * 20);

    const shiftA_plan = Math.floor(plan / 3);
    const shiftB_plan = Math.floor(plan / 3);
    const shiftC_plan = plan - shiftA_plan - shiftB_plan;

    return {
      process,
      plan,
      actual,
      shiftA_plan,
      shiftA_actual: shiftA_plan - Math.floor(Math.random() * 8),
      shiftB_plan,
      shiftB_actual: shiftB_plan - Math.floor(Math.random() * 8),
      shiftC_plan,
      shiftC_actual: shiftC_plan - Math.floor(Math.random() * 8),
    };
  });
};

const Production = () => {
  const originalData = useMemo(() => generateData(), []);

  const [sortBy, setSortBy] = useState("");
  const [filter, setFilter] = useState("all");

  /* Filter + Sort Logic */
  const processedData = useMemo(() => {
    let result = [...originalData];

    // Filter
    if (filter !== "all") {
      result = result.filter((row) => row.process === filter);
    }

    // Sort
    if (sortBy === "plan") result.sort((a, b) => b.plan - a.plan);
    if (sortBy === "actual") result.sort((a, b) => b.actual - a.actual);
    if (sortBy === "process") result.sort((a, b) => a.process.localeCompare(b.process));
    if (sortBy === "efficiency") {
      result.sort((a, b) => (b.actual / b.plan) - (a.actual / a.plan));
    }

    return result;
  }, [sortBy, filter, originalData]);

  /* Totals Calculation */
  const totals = useMemo(() => {
    const totalPlan = processedData.reduce((sum, row) => sum + row.plan, 0);
    const totalActual = processedData.reduce((sum, row) => sum + row.actual, 0);
    return {
      totalPlan,
      totalActual,
      efficiency: totalPlan
        ? ((totalActual / totalPlan) * 100).toFixed(1)
        : 0,
    };
  }, [processedData]);

  return (
    <div className="production">

      {/* Header Section */}
      <div className="production-header">
        <div className="left-controls">

          <input type="date" className="date-picker" />

          {/* Sort Dropdown */}
          <select
            className="control-dropdown"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="process">Process Name</option>
            <option value="plan">Plan (High → Low)</option>
            <option value="actual">Actual (High → Low)</option>
            <option value="efficiency">Efficiency</option>
          </select>

          {/* Filter Dropdown */}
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
            {processedData.map((row, index) => {
              const efficiency = ((row.actual / row.plan) * 100).toFixed(1);

              return (
                <tr
                  key={index}
                  className={row.actual < row.plan ? "under-target" : ""}
                >
                  <td>{row.process}</td>
                  <td>{row.plan}</td>
                  <td>{row.actual}</td>
                  <td>{efficiency}%</td>
                  <td>{row.shiftA_plan}</td>
                  <td>{row.shiftA_actual}</td>
                  <td>{row.shiftB_plan}</td>
                  <td>{row.shiftB_actual}</td>
                  <td>{row.shiftC_plan}</td>
                  <td>{row.shiftC_actual}</td>
                </tr>
              );
            })}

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

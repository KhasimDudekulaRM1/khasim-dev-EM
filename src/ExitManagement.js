import React, { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({ baseURL: "https://localhost:7036/api" });

export default function ExitManagement() {
  const [exits, setExits] = useState([]);
  const [formData, setFormData] = useState({
    exitID: null, 
    employeeID: "",
    resignationDate: "",
    noticePeriod: "",
    exitReason: "",
    clearanceStatus: ""
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchExits();
  }, []);

  const fetchExits = async () => {
    try {
      const res = await api.get("/EmployeeExits");
      setExits(res.data);
    } catch (err) {
      console.error("Failed to fetch exits:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/EmployeeExits/${editingId}`, formData);
      } else {
        await api.post("/EmployeeExits", formData);
      }
      setFormData({
        employeeID: "",
        resignationDate: "",
        noticePeriod: "",
        exitReason: "",
        clearanceStatus: ""
      });
      setEditingId(null);
      fetchExits();
    } catch (err) {
      console.error("Save failed:", err.response?.data || err);
      alert("Save failed! Check console for details.");
    }
  };

  const handleEdit = (exit) => {
    setFormData({
        exitID: exit.exitID,
      employeeID: exit.employeeID,
      resignationDate: exit.resignationDate ? exit.resignationDate.split("T")[0] : "",
      noticePeriod: exit.noticePeriod,
      exitReason: exit.exitReason,
      clearanceStatus: exit.clearanceStatus
    });
    setEditingId(exit.exitID);
  };

  const handleDelete = async (exitID) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      try {
        await api.delete(`/EmployeeExits/${exitID}`);
        fetchExits();
      } catch (err) {
        console.error("Delete failed:", err.response?.data || err);
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Exit Management</h2>

      {/* Form */}
      <div className="card p-4 mb-4 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-3">
              <input
                className="form-control"
                name="employeeID"
                placeholder="Employee ID"
                value={formData.employeeID}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-3">
              <input
                type="date"
                className="form-control"
                name="resignationDate"
                value={formData.resignationDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2">
              <select
                className="form-select"
                name="noticePeriod"
                value={formData.noticePeriod}
                onChange={handleChange}
                required
              >
                <option value="">Notice Period</option>
                <option value="30">30</option>
                <option value="60">60</option>
                <option value="90">90</option>
              </select>
            </div>

            <div className="col-md-2">
              <select
                className="form-select"
                name="exitReason"
                value={formData.exitReason}
                onChange={handleChange}
                required
              >
                <option value="">Reason</option>
                <option value="career growth">Career Growth</option>
                <option value="personal issue">Personal Issue</option>
                <option value="higher studies">Higher Studies</option>
              </select>
            </div>

            <div className="col-md-2">
              <select
                className="form-select"
                name="clearanceStatus"
                value={formData.clearanceStatus}
                onChange={handleChange}
                required
              >
                <option value="">Status</option>
                <option value="Closed">Closed</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          <div className="mt-3 d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              {editingId ? "Update" : "Add"}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setFormData({ employeeID: "", resignationDate: "", noticePeriod: "", exitReason: "", clearanceStatus: "" });
                  setEditingId(null);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover shadow-sm">
          <thead className="table-light">
            <tr>
              <th>Employee ID</th>
              <th>Resignation Date</th>
              <th>Notice Period</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {exits.map((exit) => (
              <tr key={exit.exitID}>
                <td>{exit.employeeID}</td>
                <td>{exit.resignationDate ? new Date(exit.resignationDate).toLocaleDateString() : ""}</td>
                <td>{exit.noticePeriod}</td>
                <td>{exit.exitReason}</td>
                <td>{exit.clearanceStatus}</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(exit)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(exit.exitID)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";

// ✅ Use a baseURL so API calls go to your backend, not React dev server
const api = axios.create({
  baseURL: "https://localhost:7036/api"
});

export default function EmployeeDirectory() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    directoryID: null,
    employeeID: "",
    name: "",
    designation: "",
    department: "",
    officeMail: ""
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  // ✅ Fetch Employee Directory from API
  const fetchEmployees = async () => {
    try {
      const res = await api.get("/EmployeeDirectory");
      setEmployees(res.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  // ✅ Handle form inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Add or update employee directory entry
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/EmployeeDirectory/${editingId}`, formData);
      } else {
        await api.post("/EmployeeDirectory", formData);
      }

      // reset form after save
      setFormData({
        employeeID: "",
        name: "",
        designation: "",
        department: "",
        officeMail: ""
      });
      setEditingId(null);

      fetchEmployees();
    } catch (err) {
      console.error("Save failed:", err.response?.data || err);
      alert("Save failed: " + JSON.stringify(err.response?.data || err));
    }
  };

  // ✅ Edit employee
  const handleEdit = (emp) => {
    setFormData({
        directoryID: emp.directoryID,
      employeeID: emp.employeeID || "",
      name: emp.name || "",
      designation: emp.designation || "",
      department: emp.department || "",
      officeMail: emp.officeMail || ""
    });
    setEditingId(emp.directoryID); // use DirectoryID for editing
  };

  // ✅ Delete employee
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete?")) {
      try {
        await api.delete(`/EmployeeDirectory/${id}`);
        fetchEmployees();
      } catch (err) {
        console.error("Delete failed:", err);
      }
    }
  };

  return (
    <div className="container mt-3">
      <h2>Employee Directory</h2>

      {/* ✅ Form */}
      <form onSubmit={handleSubmit} className="card p-3 mb-3">
        <div className="mb-2">
          <label>Employee ID</label>
          <input
            name="employeeID"
            className="form-control"
            value={formData.employeeID}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-2">
          <label>Name</label>
          <input
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-2">
          <label>Designation</label>
          <input
            name="designation"
            className="form-control"
            value={formData.designation}
            onChange={handleChange}
          />
        </div>
        <div className="mb-2">
          <label>Department</label>
          <input
            name="department"
            className="form-control"
            value={formData.department}
            onChange={handleChange}
          />
        </div>
        <div className="mb-2">
          <label>Office Mail</label>
          <input
            name="officeMail"
            className="form-control"
            value={formData.officeMail}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {editingId ? "Update" : "Add"}
        </button>
        {editingId && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => {
              setFormData({
                employeeID: "",
                name: "",
                designation: "",
                department: "",
                officeMail: ""
              });
              setEditingId(null);
            }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* ✅ Employee table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>DirectoryID</th>
            <th>EmployeeID</th>
            <th>Name</th>
            <th>Designation</th>
            <th>Department</th>
            <th>Office Mail</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp.directoryID}>
                <td>{emp.directoryID}</td>
                <td>{emp.employeeID}</td>
                <td>{emp.name}</td>
                <td>{emp.designation}</td>
                <td>{emp.department}</td>
                <td>{emp.officeMail}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(emp.directoryID)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

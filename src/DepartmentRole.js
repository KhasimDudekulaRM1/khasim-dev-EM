import React, { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7036/api"
});

export default function DepartmentRole() {
  const [roles, setRoles] = useState([]);
  const [formData, setFormData] = useState({
    roleID: null, 
    employeeID: "",
    department: "",
    designation: "",
    reportingManager: "",
    lead: "",
    effectiveDate: ""
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const res = await api.get("/EmployeeRoles");
      setRoles(res.data);
    } catch (err) {
      console.error("Error fetching roles:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/EmployeeRoles/${editingId}`, formData);
      } else {
        await api.post("/EmployeeRoles", formData);
      }
      setFormData({
        employeeID: "",
        department: "",
        designation: "",
        reportingManager: "",
        lead: "",
        effectiveDate: ""
      });
      setEditingId(null);
      fetchRoles();
    } catch (err) {
      console.error("Save failed:", err.response?.data || err);
      alert("Save failed: " + JSON.stringify(err.response?.data || err));
    }
  };

  const handleEdit = (role) => {
    setFormData({
        roleID: role.roleID, 
      employeeID: role.employeeID || "",
      department: role.department || "",
      designation: role.designation || "",
      reportingManager: role.reportingManager || "",
      lead: role.lead || "",
      effectiveDate: role.effectiveDate ? role.effectiveDate.split("T")[0] : ""
    });
    setEditingId(role.roleID);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete?")) {
      try {
        await api.delete(`/EmployeeRoles/${id}`);
        fetchRoles();
      } catch (err) {
        console.error("Delete failed:", err);
      }
    }
  };

  return (
    <div className="container mt-3">
      <h2>Department & Role Assignment</h2>
      <form onSubmit={handleSubmit} className="card p-3 mb-3">
        <input
          name="employeeID"
          placeholder="Employee ID"
          value={formData.employeeID}
          onChange={handleChange}
          required
          className="form-control mb-2"
        />
        <input
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          name="designation"
          placeholder="Designation"
          value={formData.designation}
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          name="reportingManager"
          placeholder="Reporting Manager"
          value={formData.reportingManager}
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          name="lead"
          placeholder="Lead"
          value={formData.lead}
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          type="date"
          name="effectiveDate"
          value={formData.effectiveDate}
          onChange={handleChange}
          className="form-control mb-2"
        />
        <button type="submit" className="btn btn-primary">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>RoleID</th>
            <th>EmployeeID</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Reporting Manager</th>
            <th>Lead</th>
            <th>Effective Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.length > 0 ? (
            roles.map((role) => (
              <tr key={role.roleID}>
                <td>{role.roleID}</td>
                <td>{role.employeeID}</td>
                <td>{role.department}</td>
                <td>{role.designation}</td>
                <td>{role.reportingManager}</td>
                <td>{role.lead}</td>
                <td>{role.effectiveDate?.split("T")[0]}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => handleEdit(role)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(role.roleID)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center">
                No roles found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({ baseURL: "https://localhost:7036/api" });

export default function DocumentManagement() {
  const [docs, setDocs] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    load();
    loadEmployees();
  }, []);

  const load = async () => {
    try {
      const res = await api.get("/employeedocuments");
      setDocs(res.data);
    } catch (err) {
      console.error("Failed to load documents:", err);
    }
  };

  const loadEmployees = async () => {
    try {
      const res = await api.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error("Failed to load employees:", err);
    }
  };

  const save = async (payload) => {
    try {
      // Convert date strings to proper ISO format (yyyy-MM-ddTHH:mm:ss)
      const formattedPayload = {
        ...payload,
        uploadDate: payload.uploadDate
          ? new Date(payload.uploadDate).toISOString()
          : null,
        expiryDate: payload.expiryDate
          ? new Date(payload.expiryDate).toISOString()
          : null,
      };

      if (formattedPayload.documentID) {
        await api.put(
          `/employeedocuments/${formattedPayload.documentID}`,
          formattedPayload
        );
      } else {
        await api.post("/employeedocuments", formattedPayload);
      }
      setShowForm(false);
      await load();
    } catch (err) {
      console.error("Save failed:", err.response?.data || err.message);
      alert("Save failed! Check console for details.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this document?")) return;
    try {
      await api.delete(`/employeedocuments/${id}`);
      await load();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">📄 Document Management</h3>
      <button
        className="btn btn-success mb-3"
        onClick={() => {
          setEditing({});
          setShowForm(true);
        }}
      >
        ➕ Add Document
      </button>

      {showForm && (
        <DocumentForm
          employees={employees}
          initial={editing}
          onSave={save}
          onCancel={() => setShowForm(false)}
        />
      )}

      <table className="table table-striped table-hover shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Employee</th>
            <th>Type</th>
            <th>Doc No</th>
            <th>Upload</th>
            <th>Expiry</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {docs.map((d) => (
            <tr key={d.documentID}>
              <td>{d.documentID}</td>
              <td>{d.employee?.name || d.employeeID}</td>
              <td>{d.documentType}</td>
              <td>{d.documentNo}</td>
              <td>
                {d.uploadDate
                  ? new Date(d.uploadDate).toLocaleDateString()
                  : ""}
              </td>
              <td>
                {d.expiryDate
                  ? new Date(d.expiryDate).toLocaleDateString()
                  : ""}
              </td>
              <td>
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => {
                    setEditing(d);
                    setShowForm(true);
                  }}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(d.documentID)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {docs.length === 0 && (
            <tr>
              <td colSpan="7" className="text-center text-muted">
                No documents found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function DocumentForm({ employees, initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || {});

  useEffect(() => setForm(initial || {}), [initial]);

  const handle = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  const submit = async (ev) => {
    ev.preventDefault();
    await onSave(form);
  };

  return (
    <form onSubmit={submit} className="card p-3 mb-3 shadow-sm">
      <h5 className="mb-3">
        {form.documentID ? "✏️ Edit Document" : "➕ Add Document"}
      </h5>

      <div className="mb-2">
        <label className="form-label">Employee</label>
        <select
          name="employeeID"
          value={form.employeeID || ""}
          onChange={handle}
          className="form-select"
          required
        >
          <option value="">Choose</option>
          {employees.map((e) => (
            <option key={e.employeeID} value={e.employeeID}>
              {e.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-2">
        <label className="form-label">Document Type</label>
        <select
          name="documentType"
          value={form.documentType || ""}
          onChange={handle}
          className="form-select"
          required
        >
          <option value="">Choose</option>
          <option>SSC</option>
          <option>Inter</option>
          <option>Graduation</option>
          <option>Post graduation</option>
          <option>Aadhaar</option>
          <option>PAN</option>
        </select>
      </div>

      <div className="mb-2">
        <label className="form-label">Document No</label>
        <input
          name="documentNo"
          value={form.documentNo || ""}
          onChange={handle}
          className="form-control"
          required
        />
      </div>

      <div className="mb-2">
        <label className="form-label">Upload Date</label>
        <input
          type="date"
          name="uploadDate"
          value={form.uploadDate ? form.uploadDate.split("T")[0] : ""}
          onChange={handle}
          className="form-control"
        />
      </div>

      <div className="mb-2">
        <label className="form-label">Expiry Date</label>
        <input
          type="date"
          name="expiryDate"
          value={form.expiryDate ? form.expiryDate.split("T")[0] : ""}
          onChange={handle}
          className="form-control"
        />
      </div>

      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-primary" type="submit">
          Save
        </button>
        <button className="btn btn-secondary" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

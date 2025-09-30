import React, { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({ baseURL: "https://localhost:7036/api" });

function EmployeeForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial);

  useEffect(()=> setForm(initial), [initial]);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (ev) => {
    ev.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={submit}>
      <div className="mb-2">
        <label>Name</label>
        <input name="name" value={form.name || ""} onChange={handle} className="form-control" required/>
      </div>
      <div className="mb-2">
        <label>Department</label>
        <input name="department" value={form.department || ""} onChange={handle} className="form-control" />
      </div>
      <div className="mb-2">
        <label>Mail ID</label>
        <input name="mailID" value={form.mailID || ""} onChange={handle} className="form-control" />
      </div>
      <div className="mb-2">
        <label>Joining Date</label>
        <input type="date" name="joiningDate" value={form.joiningDate ? form.joiningDate.split('T')[0] : ""} onChange={handle} className="form-control" />
      </div>
      <div className="mb-2">
        <label>Contact</label>
        <input name="contact" value={form.contact || ""} onChange={handle} className="form-control" />
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary" type="submit">Save</button>
        <button className="btn btn-secondary" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default function EmployeeProfile(){
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    try {
      const res = await api.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load employees");
    }
  };

  useEffect(()=> { load(); }, []);

  const handleAdd = () => {
    setEditing({}); // empty
    setShowForm(true);
  };

  const handleEdit = (emp) => {
    // convert date to ISO if needed
    setEditing(emp);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    await api.delete(`/employees/${id}`);
    await load();
  };

  const handleSave = async (data) => {
    if (data.employeeID) {
      await api.put(`/employees/${data.employeeID}`, data);
    } else {
      await api.post("/employees", data);
    }
    setShowForm(false);
    setEditing(null);
    await load();
  };

  return (
    <div>
      <h3>Employee Profile</h3>
      <div className="mb-2">
        <button className="btn btn-success" onClick={handleAdd}>Add Employee</button>
      </div>

      {showForm && (
        <div className="card mb-3">
          <div className="card-body">
            <EmployeeForm initial={editing || {}} onSave={handleSave} onCancel={() => { setShowForm(false); setEditing(null); }} />
          </div>
        </div>
      )}

      <table className="table table-striped">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th>Mail</th><th>Joining</th><th>Contact</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.employeeID}>
              <td>{e.employeeID}</td>
              <td>{e.name}</td>
              <td>{e.department}</td>
              <td>{e.mailID}</td>
              <td>{e.joiningDate ? new Date(e.joiningDate).toLocaleDateString() : ""}</td>
              <td>{e.contact}</td>
              <td>
                <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(e)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(e.employeeID)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

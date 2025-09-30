import React from "react";
import GreenYellowImg from './Green & Yellow Financial Consultant LinkedIn Banners.png'; 


const Sidebar = ({ active, setActive }) => {
  const items = [
    { key: "profile", label: "Employee Profile" },
    { key: "documents", label: "Document Management" },
    { key: "directory", label: "Employee Directory" },
    { key: "roles", label: "Department & Role Assignment" },
    { key: "exits", label: "Exit Management" },
  ];

  return (
    <div className="bg-light border-end" style={{ width: 260 }}>
      <div className="p-3 border-bottom">
  <h5>RM1 Coders - Management</h5>
  <img 
    src={GreenYellowImg} 
    alt="Green & Yellow" 
    style={{ width: "100%", marginTop: "10px", borderRadius: "8px" }}
  />
</div>

      <ul className="list-group list-group-flush">
        {items.map(it => (
          <li
            key={it.key}
            className={`list-group-item list-group-item-action ${active === it.key ? 'active' : ''}`}
            style={{ cursor: "pointer" }}
            onClick={() => setActive(it.key)}
          >
            {it.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;

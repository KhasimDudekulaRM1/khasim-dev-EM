import React, { useState } from "react";
import Sidebar from "./Sidebar";
import EmployeeProfile from "./EmployeeProfile";
import DocumentManagement from "./DocumentManagement";
import EmployeeDirectory from "./EmployeeDirectory";
import DepartmentRole from "./DepartmentRole";
import ExitManagement from "./ExitManagement";

function App() {
  const [active, setActive] = useState("profile");

  const renderMain = () => {
    switch (active) {
      case "profile": return <EmployeeProfile />;
      case "documents": return <DocumentManagement />;
      case "directory": return <EmployeeDirectory />;
      case "roles": return <DepartmentRole />;
      case "exits": return <ExitManagement />;
      default: return <EmployeeProfile />;
    }
  };

  return (
    <div className="d-flex vh-100">
      <Sidebar active={active} setActive={setActive} />
      <div className="flex-grow-1 p-4" style={{ overflowY: "auto" }}>
        {renderMain()}
      </div>
    </div>
  );
}

export default App;

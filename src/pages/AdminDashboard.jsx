import React, { useState } from "react";
import Navbar from "../components/Navbar";
import EmployeePage from "./EmployeePage";
import DepartmentPage from "./DepartmentPage";
import SalaryPage from "./SalaryPage";
import AdminProfile from "./AdminProfile";
import AdminPanel from "./AdminPanel";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "employees":
        return <EmployeePage />;
      case "departments":
        return  <DepartmentPage />;  
      case "salary":
        return <SalaryPage />;
      case "profile":
        return <AdminProfile />;
      default:
        return  <AdminPanel />;
    }
  };

  return (
    <div className="min-h-screen bg-light">
      <Navbar />

      <div className="d-flex">
        {/* Sidebar */}
        <aside className="bg-white p-4 shadow" style={{ width: '220px', minHeight: 'calc(100vh - 56px)' }}>
          <h5 className="text-success mb-4">Admin Panel</h5>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <button className={`btn btn-outline-success w-100 ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>Dashboard</button>
            </li>
            <li className="nav-item mb-2">
              <button className={`btn btn-outline-success w-100 ${activeTab === 'employees' ? 'active' : ''}`} onClick={() => setActiveTab('employees')}>Employees</button>
            </li>
            <li className="nav-item mb-2">
              <button className={`btn btn-outline-success w-100 ${activeTab === 'departments' ? 'active' : ''}`} onClick={() => setActiveTab('departments')}>Departments</button>
            </li>
            <li className="nav-item mb-2">
              <button className={`btn btn-outline-success w-100 ${activeTab === 'salary' ? 'active' : ''}`} onClick={() => setActiveTab('salary')}>Salary</button>
            </li>
            <li className="nav-item mb-2">
              <button className={`btn btn-outline-success w-100 ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>My Profile</button>
            </li>
          </ul>
        </aside>

        {/* Right Side Content */}
        <main className="flex-grow-1 p-4">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
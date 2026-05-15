import React from 'react';
import './dashboard.css';

const Dashboard = () => {
    const totalEmployees = 40;
    const totalDepartments = 4;
    const departmentData = [
        { name: 'Engineering', employeeCount: 15 },
        { name: 'Marketing', employeeCount: 8 },
        { name: 'Sales', employeeCount: 12 },
        { name: 'Finance', employeeCount: 5 }
    ];

    return (
        <div className="dashboard">
            <h2>Dashboard</h2>
            <div className="summary-cards">
                <div className="card">
                    <h3>Total Employees</h3>
                    <p>{totalEmployees}</p>
                </div>
                <div className="card">
                    <h3>Total Departments</h3>
                    <p>{totalDepartments}</p>
                </div>
            </div>
            <h3>Department-wise Employee Count</h3>
            <div className="department-cards">
                {departmentData.map((dept, index) => (
                    <div key={index} className="card">
                        <h4>{dept.name}</h4>
                        <p>{dept.employeeCount} employees</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
    const navigate = useNavigate();
    const departments = [
        { name: "CSE", fullName: "Computer Science" },
        { name: "ECE", fullName: "Electronics" },
        { name: "ME", fullName: "Mechanical" },
        { name: "Civil", fullName: "Civil Engineering" },
    ];

    return (
        <div className="home-container">
            <h2>Welcome to Library</h2>
            <div className="cards-grid">
                {departments.map((dept) => (
                    <div
                        key={dept.name}
                        className="dept-card"
                        onClick={() => navigate(`/department/${dept.name}`)}
                    >
                        <h3>{dept.name}</h3>
                        <p>{dept.fullName}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;

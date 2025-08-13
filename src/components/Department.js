import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Department.css";

const booksData = {
    CSE: [
        {
            title: "Clean Code",
            author: "Robert C. Martin",
            img: "/images/clean_code.jpg",
        },
        {
            title: "Intro to Algorithms",
            author: "Cormen",
            img: "/images/intro_to_algorithms.jpg",
        },
        {
            title: "The Pragmatic Programmer",
            author: "Andrew Hunt & David Thomas",
            img: "/images/pragmatic_programmer.jpg",
        },
    ],
    ECE: [
        {
            title: "Electronic Devices",
            author: "Boylestad",
            img: "/images/electronic_devices.jpg",
        },
        {
            title: "Digital Design",
            author: "Morris Mano",
            img: "/images/digital_design.jpg",
        },
        {
            title: "Signals and Systems",
            author: "Oppenheim",
            img: "/images/signals_andsystems.jpg",
        },
    ],
    ME: [
        {
            title: "Thermodynamics",
            author: "P.K. Nag",
            img: "/images/thermodynamics.jpg",
        },
        {
            title: "Mechanics of Materials",
            author: "Beer & Johnston",
            img: "/images/mechanics_of_materials.jpg",
        },
        {
            title: "Manufacturing Processes",
            author: "Kalpakjian",
            img: "/images/manufacturing_processes.jpg",
        },
    ],
    Civil: [
        {
            title: "Building Construction",
            author: "B.C. Punmia",
            img: "/images/building_construction.jpg",
        },
        {
            title: "Structural Analysis",
            author: "R.C. Hibbeler",
            img: "/images/structural_analysis.jpg",
        },
        {
            title: "Environmental Engineering",
            author: "Peavy, Rowe, Tchobanoglous",
            img: "/images/environmental_engineering.jpg",
        },
    ],
};


function Department() {
    const { deptName } = useParams();
    const navigate = useNavigate();
    const books = booksData[deptName];

    if (!books) {
        return (
            <div className="department-container">
                <h2>No books found for "{deptName}"</h2>
                <button className="back-btn" onClick={() => navigate("/")}>
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="department-container">
            <h2>{deptName} Department Books</h2>
            <div className="books-grid">
                {books.map((book, index) => (
                    <div className="book-item" key={index}>
                        <img src={book.img} alt={book.title} className="book-img" />
                        <h4>{book.title}</h4>
                        <p>{book.author}</p>
                    </div>
                ))}
            </div>
            <button className="back-btn" onClick={() => navigate("/")}>
                Back to Home
            </button>
        </div>
    );
}

export default Department;

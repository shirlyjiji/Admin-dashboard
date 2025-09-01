import { useEffect, useState } from "react";
import { Doughnut, Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
} from "chart.js";
import axios from "axios";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale
);

function Dashboard() {
    const [stats, setStats] = useState({
        forSale: 0,
        forRent: 0,
        sold: 0,
        totalProperties: 0,
    });

    const [revenue, setRevenue] = useState([]);
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [filter, setFilter] = useState("monthly"); // 👈 default filter

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/dashboard?filter=${filter}`);
                setStats(res.data.stats);
                setRevenue(res.data.revenue);
                setTotalRevenue(res.data.totalRevenue);
            } catch (err) {
                console.error("Error fetching dashboard data", err);
            }
        };

        fetchDashboardData();
    }, [filter]); // 👈 re-fetch when filter changes

    // Example labels (could be adjusted for daily/today)
    const labels =
        filter === "monthly"
            ? ["06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26"]
            : filter === "daily"
            ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
            : ["9AM", "12PM", "3PM", "6PM", "9PM"];

    const Bardata = {
        labels,
        datasets: [
            {
                label: "Revenue",
                data: revenue.length ? revenue : Array(labels.length).fill(0),
                backgroundColor: "#3366FF",
                borderRadius: 8,
                barPercentage: 0.5,
            },
        ],
    };

    const Baroption = {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false } },
            y: {
                beginAtZero: true,
                ticks: { stepSize: 200, callback: (v) => `${v / 1000}k` },
            },
        },
    };

    // Doughnut chart
    const doughnutData = (value, total, color) => ({
        labels: [],
        datasets: [
            {
                data: [value, total - value],
                backgroundColor: [color, "#EAEAEA"],
                borderWidth: 0,
                cutout: "70%",
            },
        ],
    });

    const doughnutOptions = { plugins: { legend: { display: false } } };

    return (
        <div className="container-fluid p-4 m-3 bg-light min-vh-100">
            <h2 className="mb-4 fw-bold">Dashboard</h2>

            {/* Top row cards */}
            <div className="row g-4 mb-4">
                <div className="col-md-3">
                    <div className="card shadow-sm p-3 rounded-4">
                        <h6 className="text-muted">Properties for Sale</h6>
                        <h3 className="fw-bold">{stats.forSale}</h3>
                        <div style={{ width: "90px" }}>
                            <Doughnut data={doughnutData(stats.forSale, 1000, "#3366FF")} options={doughnutOptions} />
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow-sm p-3 rounded-4">
                        <h6 className="text-muted">Properties for Rent</h6>
                        <h3 className="fw-bold">{stats.forRent}</h3>
                        <div style={{ width: "90px" }}>
                            <Doughnut data={doughnutData(stats.forRent, 1000, "#4CAF50")} options={doughnutOptions} />
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow-sm p-3 rounded-4">
                        <h6 className="text-muted">Sold Properties</h6>
                        <h3 className="fw-bold">{stats.sold}</h3>
                        <div style={{ width: "90px" }}>
                            <Doughnut data={doughnutData(stats.sold, 1000, "#FF9800")} options={doughnutOptions} />
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow-sm p-3 rounded-4">
                        <h6 className="text-muted">Total Properties</h6>
                        <h3 className="fw-bold">{stats.totalProperties}</h3>
                        <div style={{ width: "90px" }}>
                            <Doughnut data={doughnutData(stats.totalProperties, 2000, "#37474F")} options={doughnutOptions} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Revenue + side stats */}
            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="card shadow-sm p-4 rounded-4 h-100">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5>Total Revenue</h5>
                            <ul className="nav nav-pills small">
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${filter === "monthly" ? "active" : ""}`}
                                        onClick={() => setFilter("monthly")}
                                    >
                                        Monthly
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${filter === "daily" ? "active" : ""}`}
                                        onClick={() => setFilter("daily")}
                                    >
                                        Daily
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link ${filter === "today" ? "active" : ""}`}
                                        onClick={() => setFilter("today")}
                                    >
                                        Today
                                    </button>
                                </li>
                            </ul>
                        </div>
                        <h2 className="fw-bold">${totalRevenue.toLocaleString()}</h2>
                        <Bar data={Bardata} options={Baroption} height={100} />
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card shadow-sm p-3 rounded-4 mb-4">
                        <h6 className="fw-bold">Product Viewed</h6>
                        <div className="progress mb-2" style={{ height: "8px" }}>
                            <div className="progress-bar bg-primary" style={{ width: "70%" }}></div>
                        </div>
                        <small className="text-muted">561 / days</small>
                    </div>

                    <div className="card shadow-sm p-3 rounded-4 mb-4">
                        <h6 className="fw-bold">Product Listed</h6>
                        <div className="progress mb-2" style={{ height: "8px" }}>
                            <div className="progress-bar bg-success" style={{ width: "90%" }}></div>
                        </div>
                        <small className="text-muted">3,456 Units</small>
                    </div>

                    <div className="card shadow-sm p-3 rounded-4">
                        <h6 className="fw-bold">Reviews</h6>
                        <div className="progress mb-2" style={{ height: "8px" }}>
                            <div className="progress-bar bg-warning" style={{ width: "60%" }}></div>
                        </div>
                        <small className="text-muted">456 Comments</small>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;

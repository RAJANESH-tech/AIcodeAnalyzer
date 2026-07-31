import React from "react";
import "../css/dashboard.css";

function Dashboard(){

    return(
        <div className="dashboard">

            <aside className="sidebar">
                <h2>AI Analyzer</h2>

                <ul>
                    <li>Dashboard</li>
                    <li>Code Analysis</li>
                    <li>Upload Code</li>
                    <li>History</li>
                    <li>Reports</li>
                    <li>Settings</li>
                </ul>

            </aside>


            <main className="main">

                <header>
                    <h1>Dashboard</h1>
                    <button>Logout</button>
                </header>


                <section className="cards">

                    <div className="card">
                        <h3>Total Analysis</h3>
                        <p>120</p>
                    </div>


                    <div className="card">
                        <h3>Issues Found</h3>
                        <p>45</p>
                    </div>


                    <div className="card">
                        <h3>Code Quality</h3>
                        <p>85%</p>
                    </div>


                    <div className="card">
                        <h3>Languages</h3>
                        <p>5</p>
                    </div>

                </section>


                <section className="recent">

                    <h2>Recent Analysis</h2>

                    <table>

                        <thead>
                            <tr>
                                <th>File</th>
                                <th>Language</th>
                                <th>Score</th>
                                <th>Status</th>
                            </tr>
                        </thead>


                        <tbody>

                            <tr>
                                <td>Main.java</td>
                                <td>Java</td>
                                <td>90%</td>
                                <td>Good</td>
                            </tr>


                            <tr>
                                <td>app.py</td>
                                <td>Python</td>
                                <td>75%</td>
                                <td>Warning</td>
                            </tr>

                        </tbody>

                    </table>

                </section>


            </main>

        </div>
    )
}

export default Dashboard;
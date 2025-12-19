
import React from 'react';
import InterviewPanel from '../components/InterviewPanel'; 
import './Dashboard.css';
function Dashboard({ user }) {
    return (
        <div className="dashboard-content">
            <InterviewPanel user={user} />
        </div>
    );
}

export default Dashboard;
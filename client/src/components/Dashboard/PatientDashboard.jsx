import React, { useState, useEffect } from 'react';
import { LogOut, Activity, FileText, Upload, Calendar } from 'lucide-react';
import UploadReports from './UploadReports';
import ReportsList from './ReportsList';
import './Dashboard.css';

function PatientDashboard({ userData, onLogout }) {
    const [reports, setReports] = useState([]);

    
    useEffect(() => {
        if (!userData?.patientId) return;

        const fetchReports = async () => {
            try {
                const response = await fetch(`https://localhost:7066/api/Reports/${userData.patientId}`);
                if (!response.ok) throw new Error('Failed to fetch reports');
                const data = await response.json();

                const formattedReports = data.map(r => ({
                    id: r.id,
                    name: r.report_Name,
                    description: r.description,
                    date: new Date(r.uploaded_at).toLocaleString()
                }));

                setReports(formattedReports);
            } catch (error) {
                console.error('Error fetching reports:', error);
            }
        };

        fetchReports();
    }, [userData]);

    
    const handleReportUpload = (newReport) => {
        setReports(prev => [...prev, newReport]);
    };

    
    const getInitials = (name) => {
    if (!name) return '?'; 

    const parts = name.trim().split(' ');

    return parts.length > 1
        ? (parts[0][0] + parts[1][0]).toUpperCase()
        : parts[0].substring(0, 2).toUpperCase();
};


    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <div className="header-left">
                    <div className="logo"><Activity size={24} /></div>
                    <div className="header-title">
                        <h2>MediCare Hospital</h2>
                        <p>Patient Portal</p>
                    </div>
                </div>
                <div className="header-right">
                    
                    <button className="btn-logout" onClick={onLogout}>
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </div>

            <div className="dashboard-content">
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon blue"><FileText size={28} /></div>
                        <div className="stat-info">
                            <h3>{reports.length}</h3>
                            <p>Total Reports</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon green"><Upload size={28} /></div>
                        <div className="stat-info">
                            <h3>5</h3>
                            <p>Uploaded This Month</p>
                        </div>
                    </div>
                </div>

                <div className="reports-section">
                    <UploadReports userData={userData} onUploadSuccess={handleReportUpload} />
                    <ReportsList reports={reports} />
                </div>
            </div>
        </div>
    );
}

export default PatientDashboard;

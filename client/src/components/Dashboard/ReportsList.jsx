import React from 'react';
import { FileText, Eye, Download } from 'lucide-react';

function ReportsList({ reports }) {
    const handleDownload = (report) => {
        window.open(`https://localhost:7066/api/Reports/download/${report.id}`, '_blank');
    };

    return (
        <div className="content-card">
            <div className="card-header">
                <h3>My Medical Reports</h3>
            </div>

            {reports.length === 0 ? (
                <p>No reports uploaded yet.</p>
            ) : (
                <div className="reports-list">
                    {reports.map((report) => (
                        <div key={report.id} className="report-item">
                            <div className="report-info">
                                <FileText size={20} />
                                <div>
                                    <h4>{report.name}</h4>
                                    <p>{report.date} • {report.description || '-'}</p>
                                </div>
                            </div>
                            <button className="btn-download" onClick={() => handleDownload(report)}>
                                <Download size={18} /> Download
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ReportsList;

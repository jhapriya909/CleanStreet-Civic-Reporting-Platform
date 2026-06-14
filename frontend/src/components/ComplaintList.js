import React, { useState } from 'react';
import './ComplaintList.css';

function ComplaintList({ complaints }) {
  const [filter, setFilter] = useState('all');

  const filteredComplaints = filter === 'all' 
    ? complaints 
    : complaints.filter(complaint => complaint.status === filter);

  const getStatusBadge = (status) => {
    const statusClasses = {
      'pending': 'status-badge pending',
      'in-progress': 'status-badge in-progress',
      'resolved': 'status-badge resolved',
      'rejected': 'status-badge rejected'
    };
    return statusClasses[status] || 'status-badge';
  };

  const getPriorityBadge = (priority) => {
    const priorityClasses = {
      'low': 'priority-badge low',
      'medium': 'priority-badge medium',
      'high': 'priority-badge high',
      'urgent': 'priority-badge urgent'
    };
    return priorityClasses[priority] || 'priority-badge';
  };

  return (
    <div className="complaint-list-container">
      <h2>All Complaints</h2>
      
      <div className="filter-section">
        <label>Filter by Status: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="filter-select">
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="complaints-grid">
        {filteredComplaints.length === 0 ? (
          <p className="no-complaints">No complaints found.</p>
        ) : (
          filteredComplaints.map(complaint => (
            <div key={complaint.id} className="complaint-card">
              <div className="complaint-header">
                <h3>Complaint #{complaint.id}</h3>
                <div className="badges">
                  <span className={getStatusBadge(complaint.status)}>
                    {complaint.status.toUpperCase()}
                  </span>
                  <span className={getPriorityBadge(complaint.priority)}>
                    {complaint.priority.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="complaint-body">
                <p><strong>Reporter:</strong> {complaint.name}</p>
                <p><strong>Location:</strong> {complaint.location}</p>
                <p><strong>Date:</strong> {complaint.date}</p>
                <p><strong>Description:</strong> {complaint.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ComplaintList;

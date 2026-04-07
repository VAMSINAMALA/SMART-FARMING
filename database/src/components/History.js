import React, { useEffect, useState } from 'react';
import '../styles/history.css'; // Import your CSS file for styling

const History = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:5000/history', {
      headers: {
        'username': localStorage.getItem('username') || 'anonymous'
      }
    })
      .then(res => res.json())
      .then(data => setLogs(data.logs || []))
      .catch(err => console.error("Failed to fetch history:", err));
  }, []);

  return (
    <div className="history-container">
      <h2>API Usage History</h2>
      <table className="history-table">
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>Path</th>
            <th>Method</th>
            <th>Status</th>
            <th>Response</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, index) => (
            <tr key={index}>
              <td>{new Date(log.timestamp).toLocaleString()}</td>
              <td>{log.path}</td>
              <td>{log.method}</td>
              <td>{log.status}</td>
              <td>{log.response_data.slice(0, 100)}...</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default History;

import React, { useEffect, useState } from "react";

function ClaimList() {
  const [claims, setClaims] = useState([]);
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    fetchClaims(filterStatus);
  }, [filterStatus]);

  const fetchClaims = async (status) => {
    try {
      const res = await fetch(`/api/claims${status ? `?status=${status}` : ""}`);
      const data = await res.json();
      setClaims(data);
    } catch (error) {
      console.error("Error fetching claims:", error);
    }
  };

  return (
    <div>
      <h2>Claim List</h2>
      <div>
        <button onClick={() => setFilterStatus("")}>All</button>
        <button onClick={() => setFilterStatus("Approved")}>Approved</button>
        <button onClick={() => setFilterStatus("Pending")}>Pending</button>
        <button onClick={() => setFilterStatus("Rejected")}>Rejected</button>
      </div>
      <table border="1" cellPadding="8" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer Name</th>
            <th>Status</th>
            <th>Claim Amount</th>
          </tr>
        </thead>
        <tbody>
          {claims.length > 0 ? (
            claims.map((claim) => (
              <tr key={claim.id}>
                <td>{claim.id}</td>
                <td>{claim.customerName || "N/A"}</td>
                <td>{claim.status}</td>
                <td>{claim.amount}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No claims found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ClaimList;

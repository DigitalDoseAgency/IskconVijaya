import React, { useContext, useEffect } from "react";
import style from "./AllTransactions.module.css";
import { DashboardContext } from "../../../../context/DashboardContext";


const AllTransactions = () => {
  const { transactions, nityaSevaTransactions } = useContext(DashboardContext);
  const { fetchDashboardData } = useContext(DashboardContext);


  const handleDownload80G = (receiptNo) => {
    alert(`Downloading 80G certificate for receipt: ${receiptNo}`);
    // 🔹 Replace with actual API call for 80G download
  };

  
useEffect(() => {
  fetchDashboardData(); // will use apikey from localStorage
}, []);


  const handleDownloadNon80G = (receiptNo) => {
    alert(`Downloading Non-80G certificate for receipt: ${receiptNo}`);
    // 🔹 Replace with actual API call for Non-80G download
  };

  const handleDetails = (receiptNo) => {
    alert(`Showing details for receipt: ${receiptNo}`);
    // 🔹 Replace with actual action for showing details
  };

  return (
    <div className={style.container}>
      
      {/* All Transactions Section */}
      <div className={style.section}>
        <h2 className={style.title}>All Transactions</h2>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
              <th>Name</th>
              <th>Amount</th>
              <th>Download</th>
              <th>Dispatch Details</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length > 0 ? (
              transactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.date}</td>
                  <td>{txn.status}</td>
                  <td>{txn.name}</td>
                  <td>₹{txn.amount}</td>
                  <td>
                    <button
                      className={style.downloadBtn}
                      onClick={() => handleDownload80G(txn.receiptNo)}
                    >
                      80G
                    </button>
                    <button
                      className={style.downloadBtn}
                      onClick={() => handleDownloadNon80G(txn.receiptNo)}
                    >
                      NON 80G
                    </button>
                  </td>
                  <td>
                    <button className={style.downloadBtn}>
                      TRACK
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={style.noData}>
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Nitya Seva Section */}
      <div className={style.section}>
        <h2 className={style.title}>Nitya Seva</h2>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Purpose</th>
              <th>Date</th>
              <th>Status</th>
              <th>Name</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {nityaSevaTransactions.length > 0 ? (
              nityaSevaTransactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.purpose}</td>
                  <td>{txn.date}</td>
                  <td>{txn.status}</td>
                  <td>{txn.name}</td>
                  <td>₹{txn.amount}</td>
                  <td>
                    <button
                      className={style.downloadBtn}
                      onClick={() => handleDetails(txn.receiptNo)}
                    >
                      DETAILS
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={style.noData}>
                  No Nitya Seva transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllTransactions;

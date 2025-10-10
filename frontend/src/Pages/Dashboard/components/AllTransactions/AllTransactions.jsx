import React, { useContext, useEffect } from "react";
import styles from "./AllTransactions.module.css";
import { DashboardContext } from "../../../../context/DashboardContext";

const AllTransactions = () => {
  const {
    transactions = [],
    nityaSevaTransactions = [],
    fetchDashboardData,
  } = useContext(DashboardContext);

  useEffect(() => {
    if (typeof fetchDashboardData === "function") fetchDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // fetch once on mount

  const handleDownload80G = (receiptNo) => {
    alert(`Downloading 80G certificate for receipt: ${receiptNo}`);
    // replace with real download action
  };

  const handleDownloadNon80G = (receiptNo) => {
    alert(`Downloading Non-80G certificate for receipt: ${receiptNo}`);
    // replace with real download action
  };

  const handleDetails = (receiptNo) => {
    alert(`Showing details for receipt: ${receiptNo}`);
    // replace with real show-details action
  };

  return (
    <div className={styles.container}>
      {/* All Transactions Section */}
      <div className={styles.section}>
        <h2 className={styles.title}>All Transactions</h2>

        <div className={styles.tableWrapper}>
          <table className={styles.table} aria-label="All Transactions">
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
                  <tr key={txn.id || txn.receiptNo}>
                    <td data-label="Date">{txn.date}</td>
                    <td data-label="Status">{txn.status}</td>
                    <td data-label="Name">{txn.name}</td>
                    <td data-label="Amount">₹{txn.amount}</td>
                    <td data-label="Download">
                      <div className={styles.actionsCell}>
                        <button
                          className={`${styles.downloadBtn} ${styles.smallAction}`}
                          onClick={() => handleDownload80G(txn.receiptNo)}
                        >
                          80G
                        </button>
                        <button
                          className={`${styles.downloadBtn} ${styles.smallAction}`}
                          onClick={() => handleDownloadNon80G(txn.receiptNo)}
                        >
                          NON 80G
                        </button>
                      </div>
                    </td>
                    <td data-label="Dispatch">
                      <button
                        className={`${styles.downloadBtn} ${styles.trackBtn}`}
                        onClick={() => handleDetails(txn.receiptNo)}
                      >
                        TRACK
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className={styles.noData}>
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Nitya Seva Section */}
      <div className={styles.section}>
        <h2 className={styles.title}>Nitya Seva</h2>

        <div className={styles.tableWrapper}>
          <table className={styles.table} aria-label="Nitya Seva Transactions">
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
                  <tr key={txn.id || txn.receiptNo}>
                    <td data-label="Purpose">{txn.purpose}</td>
                    <td data-label="Date">{txn.date}</td>
                    <td data-label="Status">{txn.status}</td>
                    <td data-label="Name">{txn.name}</td>
                    <td data-label="Amount">₹{txn.amount}</td>
                    <td data-label="Action">
                      <button
                        className={`${styles.downloadBtn} ${styles.smallAction}`}
                        onClick={() => handleDetails(txn.receiptNo)}
                      >
                        DETAILS
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className={styles.noData}>
                    No Nitya Seva transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllTransactions;

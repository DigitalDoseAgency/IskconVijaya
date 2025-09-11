import React, { useContext } from "react";
import style from "./AllTransactions.module.css";
import { DashboardContext } from "../../../../context/DashboardContext";

const AllTransactions = () => {
  const { transactions, nityaSevaTransactions } = useContext(DashboardContext);

  const handleDownload = (receiptNo) => {
    // 🔹 Replace with actual certificate download API
    alert(`Downloading certificate for receipt: ${receiptNo}`);
  };

  return (
    <div className={style.container}>
      {/* All Transactions */}
      <div className={style.section}>
        <h2 className={style.title}>All Transactions</h2>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Receipt No</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length > 0 ? (
              transactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.date}</td>
                  <td>{txn.type}</td>
                  <td>₹{txn.amount}</td>
                  <td>{txn.receiptNo}</td>
                  <td>
                    <button
                      className={style.downloadBtn}
                      onClick={() => handleDownload(txn.receiptNo)}
                    >
                      Download Certificate
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className={style.noData}>
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Nitya Seva Transactions */}
      <div className={style.section}>
        <h2 className={style.title}>Nitya Seva Transactions</h2>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Receipt No</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {nityaSevaTransactions.length > 0 ? (
              nityaSevaTransactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.date}</td>
                  <td>{txn.type}</td>
                  <td>₹{txn.amount}</td>
                  <td>{txn.receiptNo}</td>
                  <td>
                    <button
                      className={style.downloadBtn}
                      onClick={() => handleDownload(txn.receiptNo)}
                    >
                      Download Certificate
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className={style.noData}>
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

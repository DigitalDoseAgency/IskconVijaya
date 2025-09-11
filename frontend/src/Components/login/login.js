import React, { useState } from 'react';
import styles from './login.module.css';
import loginImg from './assets/img1.png'; // Place your image in this path

const LoginModal = ({ show, onClose }) => {
  const [mobile, setMobile] = useState('');

  if (!show) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={e => e.stopPropagation()}
      >
        <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        <div className={styles.left}>
          <div>
            <h2 className={styles.title}>LOGIN</h2>
            <p className={styles.desc}>
              Log-in to save your details, view donation history and <span className={styles.red}>download 80G certificate</span> conveniently.
            </p>
          </div>
          <img src={loginImg} alt="Login Visual" className={styles.img1} />
        </div>
        <div className={styles.right}>
          <h2 className={styles.rightTitle}>LOGIN</h2>
          <div className={styles.underline}></div>
          <p className={styles.rightDesc}>
            We will send you an OTP on this mobile number and on your registered mail id.
          </p>
          <input
            type="text"
            className={styles.input}
            placeholder="Enter Mobile Number"
            value={mobile}
            onChange={e => setMobile(e.target.value)}
          />
          <button className={styles.otpBtn}>GET OTP</button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
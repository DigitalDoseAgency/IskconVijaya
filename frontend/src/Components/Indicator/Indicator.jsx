import React from 'react';
import { useNavigate } from 'react-router-dom';
import style from './indicator.module.css';
import feather from './assets/feather.png'

const FeatherIcon = () => (
  <img
    src={feather}
    alt="Peacock feather"
    className={style.icon}
  />
);

const Indicator = () => {
  const navigate = useNavigate();
  const message = (
    <>
      <FeatherIcon />
      <span className={style.text}>
        Looking forward to our next major festival? Don’t miss Janmashtami 2025 celebrations!
      </span>
      <FeatherIcon />
    </>
  );

  return (
    <div className={style.wrapper} onClick={() => navigate('/janmashtami2025')}>
      <div className={style.marquee}>
        <div className={style.message}>{message}</div>
        <div className={style.message}>{message}</div>
      </div>
    </div>
  );
};

export default Indicator;

import React from 'react'
import Header from '../../../Components/Header/Header'
import Banner from './assets/Sri_Krishna_Janmashtami_Web_Banner.jpg'
import style from './JHero.module.css'


const Hero = () => {
    return (
        <>
            <Header />
            <div className={style.JHeroSection}>
                        <img src={Banner} alt="img" />
            </div>
        </>
    )
}

export default Hero

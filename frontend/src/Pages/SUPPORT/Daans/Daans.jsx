import React from 'react'
import annadaan from './assets/annadaan.jpeg'
import vidyaDaan from './assets/vidyaDaan.jpeg'
import image from '../../Blogs/assets/0O4A6439.webp'
import style from './daans.module.css'

const Daans = () => {
    const TypesOfDaans = [
        {
            id: 1,
            h2: "ANADAAN",
            h3: "FEED THE HUNGRY",
            image: annadaan,
            alt: "annadaan",
            description: "Annadaan is the act of offering sanctified food (prasadam) that nourishes both body and spirit. Every meal we serve carries compassion, dignity, and spiritual blessings. Join us in serving thousands of free meals and help spread care, dignity, and spiritual nourishment."
        },
        {
            id: 2,
            h2: "VIDYADAAN",
            h3: "ENLIGHTEN EVERY MIND",
            image: vidyaDaan,
            alt: "vidyaDaan",
            description: "Vidyadaan shares life-changing spiritual wisdom that nurtures values, builds confidence, and inspires purpose in young hearts. By Vedic teachings to children, teenagers, and youth, we empower them to make wise choices and lead meaningful lives. Support us in distributing spiritual literature, empowering minds, and transforming communities with divine knowledge."
        },
        {
            id: 3,
            h2: "SEVADAAN",
            h3: "SERVING WITH DEVOTION",
            image: image,
            alt: "SEVADAAN",
            description: "Sevadaan is the sacred opportunity to support and serve deity worship, daily aarti, abhishek, bhoga offerings, grand festivals. Your seva sustains temple worship and inspires countless souls in their spiritual journey. Contribute today  to serve the Lord and spiritual wisdom."
        }
    ]

    return (
        <>
            <div className={style.daanSection}>
                <div className={style.cardContainer}>
                    {TypesOfDaans.map(item => (
                        <div className={style.card} key={item.id}>
                            <h2>{item.h2}</h2>
                            <h3>{item.h3}</h3>
                            <p>{item.description}</p>
                            <img src={item.image} alt={item.alt} />
                        </div>
                    ))}
                </div>
            </div>

            <div className={style.formHeading}>
                <h2 >
                    REQUESTING YOUR CONTRIBUTION
                </h2>
                <p >Your generous contributions empower us to continue our mission of spreading spiritual wisdom and preserving the rich heritage and culture</p>
            </div>

        </>
    )
}

export default Daans

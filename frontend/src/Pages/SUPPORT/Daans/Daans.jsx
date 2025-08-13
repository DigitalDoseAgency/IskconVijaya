import React from 'react'
import image from './assets/Kalash.webp'
import style from './daans.module.css'

const Daans = () => {
    const TypesOfDaans = [
        {
            id: 1,
            h2: "ANADAAN",
            h3: "FEED THE HUNGRY",
            image: image,
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati ducimus distinctio."
        },
        {
            id: 2,
            h2: "VIDYADAAN",
            h3: "ENLIGHTEN EVERY MIND",
            image: image,
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati ducimus distinctio."
        },
        {
            id: 3,
            h2: "SEVADAAN",
            h3: "SERVING WITH DEVOTION",
            image: image,
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati ducimus distinctio."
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
                            <img src={item.image} alt={item.h2} />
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

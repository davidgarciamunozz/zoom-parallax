'use client'
import styles from './styles.module.scss';
import Image from 'next/image';
import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

export default function PresentationSlides() {
    const container = useRef(null);
    
    const slides = [
        {
            title: "Slide 1",
            description: "Este es el primer slide después del zoom parallax. Puedes personalizar este contenido.",
            image: "/images/1.jpeg",
            backgroundColor: "#1a1a1a"
        },
        {
            title: "Slide 2",
            description: "Este es el segundo slide después del zoom parallax. Puedes personalizar este contenido.",
            image: "/images/2.jpeg",
            backgroundColor: "#2d2d2d"
        },
        {
            title: "Slide 3",
            description: "Este es el tercer slide después del zoom parallax. Puedes personalizar este contenido.",
            image: "/images/3.jpg",
            backgroundColor: "#1a1a1a"
        },
        {
            title: "Slide 4",
            description: "Este es el cuarto slide después del zoom parallax. Puedes personalizar este contenido.",
            image: "/images/4.jpg",
            backgroundColor: "#2d2d2d"
        }
    ];

    return (
        <div ref={container} className={styles.slidesContainer}>
            {slides.map((slide, index) => (
                <section 
                    key={index} 
                    className={styles.slide}
                    style={{ backgroundColor: slide.backgroundColor }}
                >
                    <div className={styles.slideContent}>
                        <div className={styles.textContent}>
                            <motion.h2
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                viewport={{ once: false, amount: 0.3 }}
                            >
                                {slide.title}
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                viewport={{ once: false, amount: 0.3 }}
                            >
                                {slide.description}
                            </motion.p>
                        </div>
                        <motion.div 
                            className={styles.imageContent}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            viewport={{ once: false, amount: 0.3 }}
                        >
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={slide.image}
                                    fill
                                    alt={slide.title}
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                        </motion.div>
                    </div>
                </section>
            ))}
        </div>
    );
}


import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Componente individual para cada gaviota
const Seagull = ({ id, topPosition, scale, duration, flapSpeed, delay, onComplete }) => {
    return (
        <motion.div
            style={{
                position: 'absolute',
                top: `${topPosition}%`,
                left: 0,
                scale: scale,
                pointerEvents: 'none',
                willChange: 'transform',
            }}
            // Animación de vuelo horizontal de izquierda a derecha
            initial={{ x: 'calc(100vw + 150px)' }}
            animate={{ x: '-150px' }}
            transition={{
                duration: duration,
                delay: delay,
                ease: 'linear',
            }}
            onAnimationComplete={() => onComplete(id)}
        >
            {/* Cuerpo de la gaviota con balanceo vertical (bobbing) */}
            <motion.svg
                viewBox="0 0 40 20"
                style={{
                    width: '60px',
                    height: '35px',
                    overflow: 'visible',
                }}
                animate={{ y: [2, -2] }}
                transition={{
                    duration: flapSpeed,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                }}
            >
                {/* Cuerpo central */}
                <path
                    style={{ fill: '#3e4c59' }}
                    d="M 19,10 Q 20,8 21,10 Q 20,12 19,10 Z"
                />

                {/* Ala izquierda (pivota sobre 20,10) */}
                <motion.path
                    style={{
                        fill: 'none',
                        stroke: '#3e4c59',
                        strokeWidth: 2.5,
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                        transformOrigin: '20px 10px',
                    }}
                    animate={{ rotate: [-28, 22] }}
                    transition={{
                        duration: flapSpeed,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'easeInOut',
                    }}
                    d="M 3,11 Q 12,3 20,10"
                />

                {/* Ala derecha (pivota sobre 20,10) */}
                <motion.path
                    style={{
                        fill: 'none',
                        stroke: '#3e4c59',
                        strokeWidth: 2.5,
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                        transformOrigin: '20px 10px',
                    }}
                    animate={{ rotate: [28, -22] }}
                    transition={{
                        duration: flapSpeed,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'easeInOut',
                    }}
                    d="M 20,10 Q 28,3 37,11"
                />
            </motion.svg>
        </motion.div>
    );
};

// Componente contenedor principal
export default function SeaSky() {
    const [gulls, setGulls] = useState([]);

    // Función para generar los parámetros de una gaviota aleatoria
    const generateGullData = (isInitial = false) => {
        return {
            id: Math.random().toString(36).substr(2, 9) + Date.now(),
            scale: Math.random() * 0.4 + 0.2, // Escala entre 0.2 y 0.6
            topPosition: Math.random() * 70, // Posición vertical en porcentaje
            duration: Math.random() * 12 + 15, // Tiempo de travesía entre 15s y 27s
            flapSpeed: Math.random() * 0.2 + 0.6, // Velocidad del aleteo entre 0.6s y 0.8s
            delay: isInitial ? Math.random() * 2 : Math.random() * 6, // Retraso inicial reducido para acelerar la primera carga
        };
    };

    const removeGull = (id) => {
        setGulls((prev) => prev.filter((g) => g.id !== id));
    };

    useEffect(() => {
        // Generación de gaviotas iniciales
        const initialGulls = Array.from({ length: 3 }, () => generateGullData(true));
        setGulls(initialGulls);

        let timeoutId;

        // Controlador recursivo para la aparición continua
        const spawnController = () => {
            setGulls((prev) => [...prev, generateGullData(false)]);
            const nextSpawn = Math.random() * 4000 + 3000; // Intervalo de aparición de 3 a 7 segundos
            timeoutId = setTimeout(spawnController, nextSpawn);
        };

        // Inicia el ciclo de aparición
        timeoutId = setTimeout(spawnController, 4000);

        return () => {
            clearTimeout(timeoutId);
        };
    }, []);

    return (
        <div
            style={{
                position: 'relative',
                width: '100%',
                height: '60vh', // Se ajusta al 60% del alto de la pantalla igual que tu CSS
                overflow: 'hidden'
            }}
        >
            {gulls.map((gull) => (
                <Seagull
                    key={gull.id}
                    id={gull.id}
                    topPosition={gull.topPosition}
                    scale={gull.scale}
                    duration={gull.duration}
                    flapSpeed={gull.flapSpeed}
                    delay={gull.delay}
                    onComplete={removeGull}
                />
            ))}
        </div>
    );
}
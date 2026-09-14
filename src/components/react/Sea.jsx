import React, { useRef, useEffect, useCallback } from 'react';
import { motion, useScroll, useMotionValue, useMotionValueEvent } from "framer-motion";

const Sea = () => {
    const { scrollYProgress } = useScroll();
    const rutaRef = useRef(null);

    const barcoX = useMotionValue(0);
    const barcoY = useMotionValue(0);
    const barcoRotacion = useMotionValue(0);

    // 1. Extraemos la lógica a una función reutilizable
    const actualizarPosicionBarco = useCallback((progreso) => {
        if (!rutaRef.current) return;

        const longitudTotal = rutaRef.current.getTotalLength();
        const puntoInicio = longitudTotal * 0.11;
        const puntoFin = longitudTotal * 0.26;
        const distanciaRecorrible = puntoFin - puntoInicio;
        const distanciaActual = puntoInicio + (progreso * distanciaRecorrible);

        // Obtener punto actual y siguiente
        const punto = rutaRef.current.getPointAtLength(distanciaActual);
        const puntoSiguiente = rutaRef.current.getPointAtLength(distanciaActual + 1);

        // Calcular ángulo
        const dx = puntoSiguiente.x - punto.x;
        const dy = puntoSiguiente.y - punto.y;
        const anguloRadianes = Math.atan2(dy, dx);
        const anguloGrados = (anguloRadianes * 180) / Math.PI + 10;

        // Actualizar valores
        barcoX.set(punto.x);
        barcoY.set(punto.y);
        barcoRotacion.set(anguloGrados);
    }, [barcoX, barcoY, barcoRotacion]);

    // 2. Ejecutar al cargar la página (Mount)
    useEffect(() => {
        // Pequeño delay para asegurar que el SVG se haya renderizado y los cálculos de path sean correctos
        const timeout = setTimeout(() => {
            actualizarPosicionBarco(scrollYProgress.get());
        }, 100);

        return () => clearTimeout(timeout);
    }, [actualizarPosicionBarco, scrollYProgress]);

    // 3. Ejecutar cuando el scroll cambie
    useMotionValueEvent(scrollYProgress, "change", (progreso) => {
        actualizarPosicionBarco(progreso);
    });

    return (
        <div className="relative w-300 h-280 md:w-600 ">
            <svg width="100%" height="100%" viewBox="0 0 391 472" className="overflow-visible absolute bottom-0 left-2 z-10">
                <g transform="matrix(1,0,0,1,-93.523802,-953.192614)">
                    <g transform="matrix(1.049631,0.527757,-0.965274,1.919787,262.335667,894.321706)">

                        <motion.g
                            style={{
                                x: barcoX,
                                y: barcoY,
                                rotate: barcoRotacion,
                                transformOrigin: "center center",
                                scaleY: "0.7"
                            }}
                        >
                            <image
                                href="/Barco Azul sin ola.svg"
                                width="15"
                                height="15"
                                x="-13"
                                y="-10"
                            />
                        </motion.g>

                        <path
                            ref={rutaRef}
                            fill="#76b4d2"
                            d="M41.228,97.845C42.461,32.689 48.884,13.78 98.45,4.146C171.015,-9.958 244.531,5.619 248.77,55.757C250.533,76.604 225.723,125.081 218.994,151.641C210.342,185.796 187.315,208.935 178.168,216.15C152.71,236.23 126.033,246.006 94.455,241.908C89.578,241.275 60.272,237.471 38.456,216.546C-1.346,178.371 41.251,101.959 41.228,97.845Z"
                        />
                    </g>
                </g>
            </svg>

            <svg width="95%" height="95%" viewBox="0 0 391 472" className="absolute bottom-5 left-2 z-10 fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
                <g transform="matrix(1,0,0,1,-93.523802,-953.192614)">
                    <g transform="matrix(1.049631,0.527757,-0.965274,1.919787,262.335667,894.321706)">
                        <path fill="#3a91bb" d="M41.228,97.845C42.461,32.689 48.884,13.78 98.45,4.146C171.015,-9.958 244.531,5.619 248.77,55.757C250.533,76.604 225.723,125.081 218.994,151.641C210.342,185.796 187.315,208.935 178.168,216.15C152.71,236.23 126.033,246.006 94.455,241.908C89.578,241.275 60.272,237.471 38.456,216.546C-1.346,178.371 41.251,101.959 41.228,97.845Z"></path>
                    </g>
                </g>
            </svg>

            <svg width="80%" height="80%" viewBox="0 0 391 472" className="absolute bottom-36 left-20 z-10 fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
                <g transform="matrix(1,0,0,1,-93.523802,-953.192614)">
                    <g transform="matrix(1.049631,0.527757,-0.965274,1.919787,262.335667,894.321706)">
                        <path fill="#4c5ac2" d="M41.228,97.845C42.461,32.689 48.884,13.78 98.45,4.146C171.015,-9.958 244.531,5.619 248.77,55.757C250.533,76.604 225.723,125.081 218.994,151.641C210.342,185.796 187.315,208.935 178.168,216.15C152.71,236.23 126.033,246.006 94.455,241.908C89.578,241.275 60.272,237.471 38.456,216.546C-1.346,178.371 41.251,101.959 41.228,97.845Z"></path>
                    </g>
                </g>
            </svg>

            <svg width="70%" height="70%" viewBox="0 0 391 472" className="absolute bottom-54 left-24 z-10 fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
                <g transform="matrix(1,0,0,1,-93.523802,-953.192614)">
                    <g transform="matrix(1.049631,0.527757,-0.965274,1.919787,262.335667,894.321706)">
                        <path fill="#303fad" d="M41.228,97.845C42.461,32.689 48.884,13.78 98.45,4.146C171.015,-9.958 244.531,5.619 248.77,55.757C250.533,76.604 225.723,125.081 218.994,151.641C210.342,185.796 187.315,208.935 178.168,216.15C152.71,236.23 126.033,246.006 94.455,241.908C89.578,241.275 60.272,237.471 38.456,216.546C-1.346,178.371 41.251,101.959 41.228,97.845Z"></path>
                    </g>
                </g>
            </svg>

            <svg width="60%" height="60%" viewBox="0 0 391 472" className="absolute bottom-73 left-32 z-10 fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
                <g transform="matrix(1,0,0,1,-93.523802,-953.192614)">
                    <g transform="matrix(1.049631,0.527757,-0.965274,1.919787,262.335667,894.321706)">
                        <path fill="#223096" d="M41.228,97.845C42.461,32.689 48.884,13.78 98.45,4.146C171.015,-9.958 244.531,5.619 248.77,55.757C250.533,76.604 225.723,125.081 218.994,151.641C210.342,185.796 187.315,208.935 178.168,216.15C152.71,236.23 126.033,246.006 94.455,241.908C89.578,241.275 60.272,237.471 38.456,216.546C-1.346,178.371 41.251,101.959 41.228,97.845Z"></path>
                    </g>
                </g>
            </svg>

            <svg width="50%" height="50%" viewBox="0 0 391 472" className="absolute bottom-93 left-45 z-10 fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
                <g transform="matrix(1,0,0,1,-93.523802,-953.192614)">
                    <g transform="matrix(1.049631,0.527757,-0.965274,1.919787,262.335667,894.321706)">
                        <path fill="#1f2973" d="M41.228,97.845C42.461,32.689 48.884,13.78 98.45,4.146C171.015,-9.958 244.531,5.619 248.77,55.757C250.533,76.604 225.723,125.081 218.994,151.641C210.342,185.796 187.315,208.935 178.168,216.15C152.71,236.23 126.033,246.006 94.455,241.908C89.578,241.275 60.272,237.471 38.456,216.546C-1.346,178.371 41.251,101.959 41.228,97.845Z"></path>
                    </g>
                </g>
            </svg>

            <svg width="40%" height="40%" viewBox="0 0 391 472" className="absolute bottom-114 left-60 z-10 fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
                <g transform="matrix(1,0,0,1,-93.523802,-953.192614)">
                    <g transform="matrix(1.049631,0.527757,-0.965274,1.919787,262.335667,894.321706)">
                        <path fill="#121950" d="M41.228,97.845C42.461,32.689 48.884,13.78 98.45,4.146C171.015,-9.958 244.531,5.619 248.77,55.757C250.533,76.604 225.723,125.081 218.994,151.641C210.342,185.796 187.315,208.935 178.168,216.15C152.71,236.23 126.033,246.006 94.455,241.908C89.578,241.275 60.272,237.471 38.456,216.546C-1.346,178.371 41.251,101.959 41.228,97.845Z"></path>
                    </g>
                </g>
            </svg>

            <svg width="30%" height="30%" viewBox="0 0 391 472" className="absolute bottom-134 left-80 z-10 fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
                <g transform="matrix(1,0,0,1,-93.523802,-953.192614)">
                    <g transform="matrix(1.049631,0.527757,-0.965274,1.919787,262.335667,894.321706)">
                        <path fill="#050d4d" d="M41.228,97.845C42.461,32.689 48.884,13.78 98.45,4.146C171.015,-9.958 244.531,5.619 248.77,55.757C250.533,76.604 225.723,125.081 218.994,151.641C210.342,185.796 187.315,208.935 178.168,216.15C152.71,236.23 126.033,246.006 94.455,241.908C89.578,241.275 60.272,237.471 38.456,216.546C-1.346,178.371 41.251,101.959 41.228,97.845Z"></path>
                    </g>
                </g>
            </svg>

        </div>
    );
};

export default Sea;
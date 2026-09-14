import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Sun from "./Sun.jsx";
import Sea from "./Sea.jsx";

const MainBackground = () => {
    // Al no especificar contenedor, useScroll escucha el scroll global de la página
    const { scrollY } = useScroll();

    // El sol sube (y disminuye) al hacer scroll hacia abajo
    const sunY = useTransform(scrollY, [0, 800], [0, -100]);

    // El mar baja (y aumenta su profundidad) al hacer scroll hacia abajo
    const seaY = useTransform(scrollY, [0, 800], [0, 250]);

    return (
        <div className="relative w-full h-full  pointer-events-none">

            {/* Sol animado */}
            <motion.div
                className="absolute -top-90 -left-55 z-40"
                style={{ y: sunY }}
            >
                <Sun />
            </motion.div>

            {/* Mar animado */}
            <motion.div
                className="absolute -bottom-190 -left-150 z-40 "
                style={{ y: seaY }}
            >
                <Sea />
            </motion.div>

        </div>
    );
};

export default MainBackground;
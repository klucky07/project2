"use client"
import Image from "next/image"
import { motion } from "motion/react"

export const LogoTicker = () => {
    return (
        <div className="bg-gray-500 overflow-hidden" style={{
    WebkitMaskImage:
      "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
    maskImage:
      "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",}}>
            <motion.div 
                animate={{
                    translateX: "-50%"
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop"
                }}
                className="flex gap-10 py-4 pr-10 w-[200%]"
            >
                {/* First set of logos */}
                <div className="flex gap-10 min-w-[50%] justify-around items-center">
                    <Image src="/logo-acme.png" alt="Acme" width={200} height={20} />
                    <Image src="/logo-celestial.png" alt="Celestial" width={200} height={20} />
                    <Image src="/logo-echo.png" alt="Echo" width={200} height={20} />
                    <Image src="/logo-pulse.png" alt="Pulse" width={200} height={20} />
                    <Image src="/logo-quantum.png" alt="Quantum" width={200} height={20} />
                </div>
                
                {/* Duplicate set for seamless loop */}
                <div className="flex gap-10 min-w-[50%] justify-around items-center">
                    <Image src="/logo-acme.png" alt="Acme" width={200} height={20} />
                    <Image src="/logo-celestial.png" alt="Celestial" width={200} height={20} />
                    <Image src="/logo-echo.png" alt="Echo" width={200} height={20} />
                    <Image src="/logo-pulse.png" alt="Pulse" width={200} height={20} />
                    <Image src="/logo-quantum.png" alt="Quantum" width={200} height={20} />
                </div>
            </motion.div>
        </div>
    )
}
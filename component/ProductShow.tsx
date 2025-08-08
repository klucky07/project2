"use client"
import { Fullscreen } from "lucide-react"
import { useRef } from "react";
import Image from "next/image"
import {motion, useTransform ,useScroll} from "motion/react";
export const ProductShow=()=>{
    const heroREf=useRef(null);
    const {scrollYProgress}=useScroll({
        target:heroREf,
        offset:["start end","end start"]
    })
    const translateY=useTransform(scrollYProgress,[0,1],[200,-200])
    return(
        <div ref={heroREf} className="max-w-screen bg-gradient-to-br from-black to-white flex flex-col gap-4 justify-center text-center text-white items-center pt-15 overflow-clip p-4">
            <div className="bg-white border-2 rounded-2xl px-6 z-10 border-gray-300 text-black"> Book your Productivity</div>
            <div> <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl">A more effective way to track progress</h1></div>
            <div> Lorem ipsum dolor sit amet consectetur, adipisicing  moles
                tias officia perspiciatis ullam? Ad rerum ex animi quos praese
                ntium quod unde, ut eaque corrupti mollitia est, eum aliquam eos nihil consequatur.</div>
            <div className="relative"> <Image src={"/product-image.png"} alt="failed" width={1000} height={1000} className="" />
            <motion.img src={"/pyramid.png"} alt="failed" width={220} height={220} style={{
                translateY:translateY
            }}
             className="absolute hidden md:block top-10 -right-36"/>
            <motion.img src={"/tube.png"} alt="failed" width={220} height={220} 
            style={{
                translateY:translateY
            }}
            className=" absolute hidden md:block top-80 -left-32"/></div>
        </div>
    )
} 
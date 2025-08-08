"use client"
import { Button } from "@/components/ui/button"
import { easeInOut, motion,useScroll, useTransform } from "motion/react"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import round from "../public/round.png"
import Circle from "../public/circle.png"
import Cube from "../public/cube.png"
import { useRef } from "react"
export const Hero = () => {
    const heroREf=useRef(null);
    const {scrollYProgress}=useScroll({
        target:heroREf,
        offset:["start end","end start"]
    })
    const translateY=useTransform(scrollYProgress,[0,1],[150,-150])
    return (
        <div ref={heroREf} className="text-white relative   flex flex-col lg:flex-row justify-center">
            
            <div className="  flex flex-col justify-center p-4 pl-10 gap-2">
                <h1 className=" text-5xl sm:text-6xl md:text-8xl  py-4
                tracking-tighter bg-gradient-to-b from-white via-[#b8a9da] to-[#240372] text-transparent bg-clip-text">Pathway to <p>productivity</p></h1>
                <div> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum fuga dolorem at! Consequuntur exercitationem ad harum ratione molestiae animi totam. Exercitationem sequi minus nulla ex, explicabo nemo! Sint, ea magnam.
                    quam ducimus dolores blanditiis veritatis fuga sunt sapiente quod quaerat corrupti totam velit repellendus ipsum dolore, quis odio facilis repudiandae maxime? Pariatur labore assumenda voluptates possimus?</div>
                <div className=" flex gap-2 ">
                    <Button className="border-gray-300 border-2">Get started</Button>
                    <Button className="flex items-center gap-2">
                        Learn <ArrowRight className="w-4 h-4 pt-1" />
                    </Button>

                </div>
            </div>
            <div className="mt-10"> 
                <motion.img src={round.src} alt="failed to load" 
                width={2000} height={800} 
                className=""
                animate={{
                    translateY:[-20,20],
                    
                    


                }}
                transition={{
                    repeat:Infinity,
                    repeatType:"mirror",
                    duration:2,
                    ease:"easeInOut"
                }} />    
                 
                      </div>
                      <motion.img src={Circle.src} alt="failed to load" 
                      width={160} height={200}style={{
                        translateY:translateY
                      }} 
                      className="hidden md:block absolute top-[10px] left-1/2 rotate-12 "/>
                     <motion.img src={Circle.src }
                      alt="failed load" width={200} height={200} 
                      style={{
                        translateY:translateY
                      }} 
                       className="hidden md:block absolute   top-[640px] right-[160px] rotate-y-12 rotate-x-12 transform -translate-x-1/2 "  />  
                     
        </div>
    )
}
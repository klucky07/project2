import Image from "next/image";
import styles from "./page.module.css";
import { Navbar } from "@/component/Navabr";
import { Hero } from "@/component/Hero";
import { LogoTicker } from "@/component/LogoTicker";
import { ProductShow } from "@/component/ProductShow";
import { Pricing } from "@/component/Pricing";
import { Testimonials } from "@/component/Testimonials";
import { Signup } from "@/component/SignUp";
import { Footer } from "@/component/Footer";

export default function Home() {
  return (
    <div className=" bg-gradient-to-tr from-black via-gray-900 to-gray-700 ">

 <Navbar />
      <div className="w-full min-h-screen">
       
        <Hero />

      </div>
      <div><LogoTicker /></div>
      <div>
        <ProductShow />
      </div>
      <div>
        <Pricing/>
      </div>
      <div>
        <Testimonials/>
      </div>
      <div>
        <Signup/>
      </div>
      <div>
        <Footer/>
      </div>
    </div>
  );
}

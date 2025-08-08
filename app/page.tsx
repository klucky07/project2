import Image from "next/image";
import styles from "./page.module.css";
import { Navbar } from "@/component/Navabr";
import { Hero } from "@/component/Hero";
import { LogoTicker } from "@/component/LogoTicker";
import { ProductShow } from "@/component/ProductShow";
import { Pricing } from "@/component/Pricing";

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
    </div>
  );
}

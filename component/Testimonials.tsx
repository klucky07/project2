"use client";
import Image from "next/image";
import { motion } from "framer-motion"; // Corrected from "motion/react"

// Avatar imports
import avatar1 from "../public/avatar-1.png";
import avatar2 from "../public/avatar-2.png";
import avatar3 from "../public/avatar-3.png";
import avatar4 from "../public/avatar-4.png";
import avatar5 from "../public/avatar-5.png";
import avatar6 from "../public/avatar-6.png";
import avatar7 from "../public/avatar-7.png";
import avatar8 from "../public/avatar-8.png";
import avatar9 from "../public/avatar-9.png";

const testimonials = [
  {
    text: "As a seasoned designer always on the lookout for innovative tools, Framer.com instantly grabbed my attention.",
    imageSrc: avatar1.src,
    name: "Jamie Rivera",
    username: "@jamietechguru00",
  },
  {
    text: "Our team's productivity has skyrocketed since we started using this tool.",
    imageSrc: avatar2.src,
    name: "Josh Smith",
    username: "@jjsmith",
  },
  {
    text: "This app has completely transformed how I manage my projects and deadlines.",
    imageSrc: avatar3.src,
    name: "Morgan Lee",
    username: "@morganleewhiz",
  },
  {
    text: "I was amazed at how quickly we were able to integrate this app into our workflow.",
    imageSrc: avatar4.src,
    name: "Casey Jordan",
    username: "@caseyj",
  },
  {
    text: "Planning and executing events has never been easier.",
    imageSrc: avatar5.src,
    name: "Taylor Kim",
    username: "@taylorkimm",
  },
  {
    text: "The customizability and integration capabilities of this app are top-notch.",
    imageSrc: avatar6.src,
    name: "Riley Smith",
    username: "@rileysmith1",
  },
  {
    text: "Adopting this app for our team has streamlined project management.",
    imageSrc: avatar7.src,
    name: "Jordan Patels",
    username: "@jpatelsdesign",
  },
  {
    text: "We can easily assign tasks, track progress, and manage documents.",
    imageSrc: avatar8.src,
    name: "Sam Dawson",
    username: "@dawsontechtips",
  },
  {
    text: "Its user-friendly interface and robust features support our diverse needs.",
    imageSrc: avatar9.src,
    name: "Casey Harper",
    username: "@casey09",
  },
];

export const Testimonials = () => {
  return (
    <div className="flex flex-col justify-center items-center text-white pt-10 px-4 overflow-hidden">
      <div className="text-center mb-20 z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">What Our Users Say</h1>
        <p className="text-gray-300 mt-2">Read the reviews from our users to know more about us</p>
      </div>

      {/* Outer container with masking and fixed height */}
      <div
        className="relative max-w-6xl w-full overflow-hidden"
        style={{
          height: "600px", // or any suitable height
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        <motion.div
          className="flex flex-col gap-8"
          animate={{ y: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* First set of testimonials */}
          <TestimonialGrid />
          {/* Duplicate set of testimonials for smooth loop */}
          <TestimonialGrid />
        </motion.div>
      </div>
    </div>
  );
};

// Subcomponent for cleaner duplication
const TestimonialGrid = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4">
    {testimonials.map((testimonial, index) => (
      <div
        key={index}
        className="bg-gray-700 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
      >
        <div className="flex items-center gap-4 mb-4">
          <Image
            src={testimonial.imageSrc}
            alt={testimonial.name}
            width={50}
            height={50}
            className="rounded-full"
          />
          <div>
            <h3 className="font-semibold text-lg">{testimonial.name}</h3>
            <p className="text-sm text-gray-400">{testimonial.username}</p>
          </div>
        </div>
        <p className="text-gray-200 text-sm">{testimonial.text}</p>
      </div>
    ))}
  </div>
);

import { motion } from "framer-motion"
import Spline from "@splinetool/react-spline"

const Hero = () => {
  return (
    
    <section className="h-screen bg-gradient-to-b from-violet-900
    to-black flex xl:flex-row flex-col-reverse items-center justify-between
    lg:px-24 relative overflow-hidden">
      {/* left */}
      <div className="z-40 xl:mb-0 mb-[20%]">
        <motion.h1
        initial={{opacity:0,y:80}}
        animate={{opacity:1, y:0}}
        transition={{
          type:"spring",
          stiffness:40,
          damping:25,
          delay:1.3,
          duration:1.5
        }}
        className=" text-5xl md:text-7xl
        lg:text-8xl font-bold z-10 mb-6">
          Innovative Foundation <br/> Efficient Result
        </motion.h1>
        <motion.p
                initial={{opacity:0,y:80}}
        animate={{opacity:1, y:0}}
        transition={{
          type:"spring",
          stiffness:40,
          damping:25,
          delay:1.8,
          duration:1.5
        }}
         className="text-xl md:text-1xl lg:text-2xl text-purple-200
        max-w-2xl">
        As a full stack web developer, I specialize in designing and building robust, responsive, and scalable web applications from end to end. With hands-on experience in both front-end and back-end technologies—including JavaScript, React, Node.js, and databases like MongoDB and MySQL—I have developed and deployed projects that emphasize intuitive user experiences and efficient server-side logic. My approach blends creativity in interface design with strong problem-solving on the backend, ensuring seamless integration across all layers of the stack. I am passionate about collaborating with others to create innovative solutions, constantly learning new skills, and delivering impactful digital products that meet modern business needs.

        </motion.p>
      </div>
      <Spline className="absolute xl:right-[-28%] 
      right-0 top-[-20%] " scene="https://prod.spline.design/xgM7irVLyOdMrOh2/scene.splinecode" />




    </section>
    
  )
}

export default Hero
import { useRef, useEffect } from "react";
import { gsap } from "gsap/gsap-core";

const Custom = () => {
  const cursor=useRef(null);
  const cursorborderref=useRef(null);
  const ismobile=typeof window!=="undefined" &&
  window.matchMedia("(max-width: 768px)").matches

  if(ismobile){
    return null;
  }
  useEffect(()=>{
    const cur=cursor.current
    const cursorborder=cursorborderref.current
    gsap.set([cur,cursorborder],{
      xPercent:-50,
      yPercent:-50
    })
    const xTo=gsap.quickTo(cur, "x",{
      duration:0.2, ease:"power3.out"
    })
        const yTo=gsap.quickTo(cur, "y",{
      duration:0.2, ease:"power3.out"
    })
    const xToBorder=gsap.quickTo(cursorborder,"x",
      {duration:0.5,ease:"power.out"}
    )
        const yToBorder=gsap.quickTo(cursorborder,"x",
      {duration:0.5,ease:"power3.out"}
    )
    const handleMouseMove=(e)=>{
      xTo(e.clientX)
      yTo(e.clientX)
      yToBorder(e.clientX)
      xToBorder(e.clientX)
    }
    window.addEventListener("mousemove",handleMouseMove)
    document.addEventListener("mousedown",()=>{
      gsap.to([cur,cursorborder],{
        scale:0.6,
        duration:0.2,
      })
    })
 
    document.addEventListener("mouseup",()=>{
      gsap.to([cur,cursorborder],{
        scale:1,
        duration:0.2,
      })
    })

  },[])
  return (
    <>
    <div
    ref={cursor}
    className="fixed top-0 left-0 w-[20px] h-[20px]
    bg-white rounded-full pointer-events-none z-[999] mix-blend-difference
    "
    
    />
    <div
    ref={cursorborderref}
    className="fixed top-0 left-0 w-[40px]
    h-[40px] border rounded-full border-white pointer-events-none
    z-[999] mix-blend-difference opacity-45">

    </div>

    </>
   
  )
}

export default Custom
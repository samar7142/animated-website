import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";
import { gsap } from "gsap";

const Agence = () => {
  const imageDivRef = useRef(null);
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        markers: true,
        start: "top 24%",
      }
    })
  })
  return (
    <div>
      <div className="section1">
        <div ref={imageDivRef} className="h-[20vw] overflow-hidden w-[15vw] absolute top-50 left-125 rounded-3xl">
          <img
            className="rounded-2xl object-cover"
            src="../../../public/agence/img1.jpg"
            alt=""
          />
        </div>
        <div className="relative font-[font2]">
          <div className="mt-[55vh]">
            <h1 className="text-[20vw] leading-[18vw] text-center">
              SEVEN7Y <br />
              TWO
            </h1>
          </div>
          <div className="pl-[40%] mt-10">
            <p className="text-5xl">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We’re
              inquisitive and open-minded, and we make sure creativity crowds
              out ego from every corner. A brand is a living thing, with values,
              a personality and a story. If we ignore that, we can achieve
              short-term success, but not influence that goes the distance. We
              bring that perspective to every brand story we help tell.
            </p>
          </div>
        </div>
      </div>
      <div className="section2 h-screen">

      </div>
    </div>
  );
};

export default Agence;

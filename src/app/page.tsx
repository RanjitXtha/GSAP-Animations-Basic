"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis, { LenisOptions } from "@studio-freight/lenis";

export default function Page() {
  gsap.registerPlugin(ScrollTrigger);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ===== LENIS SETUP =====
    const lenis = new Lenis({
      lerp: 0.1, // Adjust smoothness (lower = smoother)
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);

    // ===== MENU ANIMATION =====
    const menu = menuRef.current;
    if (!menu) return;

    const tl = gsap.timeline({ paused: true });
    tl.to(menu, {
      width: "45rem",
      height: "100dvh",
      duration: 0.6,
      ease: "power3.in",
    });

    tl.fromTo(
      ".menu-item",
      { display: "none", opacity: 0, y: 40 },
      { display: "flex", opacity: 1, y: 0, duration: 0.4 }
    );

    const menuItems = document.querySelectorAll(".menu-item");

    menuItems.forEach((item) => {
      const letters = item.querySelectorAll("span > span"); // white letters
      const duplicates = item.querySelectorAll("span > div"); // red letters

      item.addEventListener("mouseenter", () => {
        gsap.to(letters, {
          scaleY: 0,
          transformOrigin: "bottom center",
          y: "-100%",
          stagger: -0.03,
          duration: 0.2,
          ease: "sine.inOut"
        });

        gsap.to(duplicates, {
          scaleY: 1,
          transformOrigin: "top center",
          top: "0%",
          stagger: -0.03,
          duration: 0.2,
          ease: "sine.inOut"
        });
      });

      item.addEventListener("mouseleave", () => {
        gsap.to(letters, {
          scaleY: 1,
          y: "0%",
          stagger: -0.03,
          duration: 0.2,
          ease: "sine.inOut"
        });

        gsap.to(duplicates, {
          scaleY: 0,
          top: "100%",
          stagger: -0.03,
          duration: 0.2,
          ease: "sine.inOut"
        });
      });
    });

    const handleEnter = () => {
      tl.timeScale(1).play();
    };
    const handleLeave = () => {
      tl.timeScale(2).reverse();
    };

    // ===== SCROLL ANIMATIONS =====
    gsap.fromTo(".text-1", { x: "-100%" }, {
      x: "-50%",
      scrollTrigger: {
        trigger: ".hero",
        scrub: 1,
        start: "top 0%",
      }
    });

    gsap.fromTo(".text-2", { x: "75%" }, {
      x: "50%",
      scrollTrigger: {
        trigger: ".hero",
        scrub: 1,
        start: "top 0%",
      }
    });

    gsap.fromTo(".zoom-text", { scale: 1 }, {
      scale: 200,
      scrollTrigger: {
        trigger: ".zoom-container",
        start: "top top",
        end: "+=3600",
        scrub: 1,
        pin: true,
      },
      ease: "sine.inOut"
    });

    const tl2 = gsap.timeline({
      scrollTrigger: {
        id: "titleTrigger",
        trigger: ".title",
        scrub: 2,
        pin: true,
        start: "top top",
        end: "+=3500",
      },
    });

    tl2.fromTo(
      ".title div:nth-child(1), .title div:nth-child(3)",
      { x: "100%" },
      { x: "-50%" }
    );

    tl2.fromTo(
      ".title div:nth-child(2)",
      { x: "-100%" },
      { x: "50%" },
      "<"
    );

    tl2.to(".title div:nth-child(1) h1", { marginTop: "35%" });
    tl2.to(".title div:nth-child(3) h1", { marginBottom: "35%" }, "<");

    tl2.to(".title div:nth-child(1) h1, .title div:nth-child(3) h1", {
      display: "none"
    });

    tl2.to(".title div:nth-child(2) h1", {
      fontSize: "3.5rem",
      ease: "sine.inOut"
    }, "<");

    tl2.to(".title-text", {
      y: "-20%",
      ease: "power4.out"
    });


    // ===== CUSTOM CURSOR =====
    document.addEventListener("mousemove", (e: MouseEvent) => {
      gsap.to(".custom-cursor", {
        x: e.clientX,
        y: e.clientY,
        ease: "back.out",
        duration: 1
      });
    });

    const images = document.querySelectorAll(".images img");
    images.forEach((img) => {

      gsap.fromTo(img, { y: -100 }, {
        y: 5,
        scrollTrigger: {
          trigger: img,
          scrub: 1,        }
      });

      img?.addEventListener("mouseenter", () => {
        gsap.to(".custom-cursor", { opacity: 1, scale: 1 });
      });
      img?.addEventListener("mouseleave", () => {
        gsap.to(".custom-cursor", { opacity: 0, scale: 0 });
      });
    });

    // ===== PROJECT SECTION (HORIZONTAL SCROLL) =====
    const projectSection = document.querySelector(".project-section") as HTMLDivElement;

    const tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: projectSection,
        start: "top top",
        end: () => "+=" + (projectSection.scrollWidth - window.innerWidth),
        scrub: 1,
        pin: true,
      }
    });

    tl3.to(".project", {
      x: () => -(projectSection.scrollWidth - window.innerWidth),
      ease: "none"
    });

    const projects = gsap.utils.toArray<HTMLElement>(".project > div");

    projects.forEach((project) => {
      const redDiv = project.querySelector<HTMLElement>(".red-div");
      if (!redDiv) return;

      gsap.set(redDiv, { yPercent: 75 });

      gsap.to(redDiv, {
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: redDiv,
          containerAnimation: tl3,
          start: "left 100%",
          end: "+=" + redDiv.offsetWidth,
          scrub: 0.5,
          markers: true,
        }
      });
    });

    menu.addEventListener("mouseenter", handleEnter);
    menu.addEventListener("mouseleave", handleLeave);

    // ===== SVG DRAW =====
    let svg = document.querySelector("svg");
    let path = svg?.querySelector("path");
    const pathLength = path?.getTotalLength();
    gsap.set(path!, { strokeDasharray: pathLength });
    gsap.fromTo(path!, { strokeDashoffset: pathLength }, {
      strokeDashoffset: 0,
      duration: 20,
      ease: "none",
      scrollTrigger: {
        trigger: ".svg-container",
        start: "top 50%",
        end: "bottom top",
        scrub: 2,
      }
    });

    return () => {
      menu.removeEventListener("mouseenter", handleEnter);
      menu.removeEventListener("mouseleave", handleLeave);
      tl3.kill();
      ScrollTrigger.getAll().forEach(st => st.kill());
      lenis.destroy();
    };
  }, []);

  const items = ["CREATIVE", "HOME", "ABOUT"];

  return (
    <div>
      {/* MENU */}
      <div
        ref={menuRef}
        className="fixed z-50 bg-gray-800 w-24 h-24 m-4 menu text-[10rem] flex flex-col justify-center font-extrabold"
      >
        <div className="flex flex-col justify-center px-8">
          <ul className="space-y-0 flex flex-col">
            {items.map((item, i) => (
              <li
                key={i}
                className="flex w-full h-full menu-item cursor-pointer overflow-hidden"
              >
                {item.split("").map((e, index) => (
                  <span
                    key={index}
                    className="text-white text-[8vw] font-bold leading-[0.95] relative overflow-hidden"
                  >
                    <span className="inline-block">{e}</span>
                    <div className="text-red-400 absolute top-[100%] left-0 inline-block">
                      {e}
                    </div>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* HERO */}
      <div className="relative w-full h-screen hero overflow-hidden bg-gray-900">
        <h1 className="fancy-text text-1 absolute left-1/2 top-[30%] -translate-y-1/2  text-[20rem] text-white font-bold">
          RANJIT
        </h1>
        <h1 className="fancy-text text-2 absolute right-1/2 top-[70%] -translate-y-1/2 text-[20rem] text-white font-bold">
          SHRESTHA
        </h1>
      </div>

      {/* VIDEO + ZOOM */}
      <div className="w-full h-screen relative overflow-hidden">
        <video autoPlay loop muted className="fixed -z-1 inset-0 h-full w-full object-cover">
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div className="w-full h-screen zoom-container bg-white flex justify-center items-center mix-blend-screen">
          <h1 className="text-[20rem] zoom-text">RANJIT</h1>
        </div>
      </div>

      {/* TITLE */}
      <div className="title relative w-full h-screen text-white overflow-hidden leading-0 text-center">
        <div className="z-20 p-0 m-0 leading-0 overflow-hidden h-[18rem] w-full flex justify-center items-center text-[20rem] absolute top-1/6 -translate-y-1/2 left-1/2 ">
          <h1 className="">SHRESTHA</h1>
        </div>
        <div className="z-20 overflow-hidden h-[18rem] w-full flex justify-center items-center text-[20rem] absolute top-1/2 -translate-y-1/2 right-1/2">
          <h1 className="">SHRESTHA</h1>
        </div>
        <div className="z-20 overflow-hidden h-[18rem] w-full flex justify-center items-center text-[20rem] absolute bottom-1/6 translate-y-1/2 left-1/2">
          <h1>SHRESTHA</h1>
        </div>
      </div>

      <div className="title-text  max-w-7xl mx-auto text-7xl text-center w-full h-auto text-white leading-20">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae fugit quibusdam dolorem incidunt sint voluptas! Eius possimus hic expedita asperiores cupiditate, deleniti, quidem impedit quos culpa ab modi quasi blanditiis?
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae fugit quibusdam dolorem incidunt sint voluptas! Eius possimus hic expedita asperiores cupiditate, deleniti, quidem impedit quos culpa ab modi quasi blanditiis?
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae fugit quibusdam dolorem incidunt sint voluptas! Eius possimus hic expedita asperiores cupiditate, deleniti, quidem impedit quos culpa ab modi quasi blanditiis?
      </div>

      <div className="images h-full w-full relative ">
        <div className="relative w-full max-w-7xl mx-auto grid grid-cols-2  gap-24">
          <div className="bg-cyan-100 w-full h-[35rem] overflow-hidden image">
            <img src="img.png" alt="ss" className="object-cover w-[130%] h-[130%]" />
            <button className="w-40 h-12 bg-white absolute left-20 bottom-10 rounded-full z-20">Project</button>
          </div>
          <div className="flex justify-end">
            <div className="bg-cyan-100 w-[30rem]  h-[20rem] overflow-hidden image">
              <img src="img.png" alt="ss" className="object-cover w-[130%] h-[130%]" />
              <button className="w-40 h-12 bg-white absolute left-20 bottom-10 rounded-full z-20">Project</button>
            </div>
          </div>
        </div>
        <div className="relative mt-24 w-full max-w-7xl mx-auto -translate-y-10">
          <div className=" w-full h-[40rem] overflow-hidden image">
            <img src="img.png" alt="ss" className="object-cover w-[130%] h-[130%]" />
            <button className="w-40 h-12 bg-white absolute left-20 bottom-10 rounded-full z-20">Project</button>
          </div>
        </div>
      </div>


      {/* PROJECTS */}
      <div className="project-section h-screen w-full overflow-hidden bg-white">
        <div className="project flex h-full w-max">
          {/* Section 1 */}
          <div className="flex h-full">
            <div className="w-screen pr-16 pl-12 flex items-center justify-center">
              <div className="w-full h-full bg-cyan-300 pt-28 text-5xl text-end">PPPPPPP</div>
            </div>
            <div className="w-[40rem] h-full bg-red-500 red-div"></div>
          </div>
          {/* Section 2 */}
          <div className="flex h-full">
            <div className="w-screen pr-16 pl-12 flex items-center justify-center">
              <div className="w-full h-full bg-cyan-300"></div>
            </div>
            <div className="w-[40rem] h-full bg-red-500 red-div"></div>
          </div>
        </div>
      </div>

      {/* CURSOR */}
      <div className="fixed z-100 top-0 left-0 opacity-0 scale-0 custom-cursor text-2xl w-32 h-32  pointer-events-none -translate-1/2 flex justify-center items-center rounded-full bg-white shadow">
        VIEW WORK
      </div>
    </div>
  );
}

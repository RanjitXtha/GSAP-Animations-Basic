"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis, { LenisOptions } from "@studio-freight/lenis";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

const milestones = [
  { progress: 0.08, year: "2017", text: "Completed SEE from Pawan Prakriti School", alignment: "-translate-x-[8rem]" },
  { progress: 0.15, year: "2019", text: "Graduated +2 From MileStone Int'l College", alignment: "-translate-y-6 -translate-x-[8rem]" },
  { progress: 0.27, year: "2021", text: "Joined Bachelors Bsc.CSIT at Bhaktapur Multiple Campus", alignment: "-translate-x-[8rem]" },
  { progress: 0.38, year: "2022", text: "Exploring Web Development, Game Development and Graphics Designing. Learning and Growing Skills, creating personal Projects primarily in web development (MERN stack)", alignment: "translate-y-18 -translate-x-16" },
  { progress: 0.48, year: "2024", text: "Started MERN internship at Palmmind Technology", alignment: "-translate-x-[8rem]" },
  { progress: 0.62, year: "2024", text: "Completed Internship. Started Full-time Role at Palmmind Technology", alignment: "translate-y-8 -translate-x-[7rem]" },
  { progress: 0.67, year: "2024", text: "Completed Bsc.CSIT bachelor's degree", alignment: "-translate-y-8 -translate-x-[8rem]" },
];

const cards = [
  { tag: "Chapter 01", title: "The\nBeginning", desc: "Started with nothing but a laptop and a vision.", bg: "#0f0f0f" },
  { tag: "Chapter 02", title: "First\nBreakthrough", desc: "Landed the first big client. Everything changed.", bg: "#1a1a2e" },
  { tag: "Chapter 03", title: "Building\nthe Studio", desc: "Grew into a team of five passionate creatives.", bg: "#0f3460" },
  { tag: "Chapter 04", title: "Going\nGlobal", desc: "Projects spanning three continents.", bg: "#533483" },
];

const REVEAL_DELAY = 0.03;

export default function Page() {
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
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
          scrub: 1,
        }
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
          // markers: true,
        }
      });
    });

    menu.addEventListener("mouseenter", handleEnter);
    menu.addEventListener("mouseleave", handleLeave);

    const svgPath = document.querySelector(".svg-container path") as SVGPathElement;
    const dot = document.querySelector(".path-dot") as HTMLElement;
    const svgEl = document.querySelector(".svg-container svg") as SVGSVGElement;
    const svgRect = svgEl.getBoundingClientRect();
    const containerRect = document.querySelector(".svg-container")!.getBoundingClientRect();

    const pathLength = svgPath.getTotalLength();

    if (svgPath && dot) {
      const pathLength = svgPath.getTotalLength();

      // Stroke draw animation
      gsap.set(svgPath, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      const scrollConfig = {
        trigger: ".svg-section",
        markers: true,
        start: "top 100",
        end: "bottom bottom",
        scrub: 1,
      };

      gsap.to(svgPath, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: scrollConfig,
      });

      // Dot follows the path tip
      gsap.to(dot, {
        ease: "none",
        motionPath: {
          path: svgPath,
          align: svgPath,
          alignOrigin: [0.5, 0.5], // center of dot aligns to path
          autoRotate: false,
        },
        scrollTrigger: scrollConfig,
      });
    }

    milestones.forEach((milestone, i) => {
      const point = svgPath.getPointAtLength(milestone.progress * pathLength);

      // Convert SVG coords to container-relative pixels
      const scaleX = svgRect.width / 782;   // SVG viewBox width
      const scaleY = svgRect.height / 3297; // SVG viewBox height

      const x = svgRect.left - containerRect.left + point.x * scaleX;
      const y = svgRect.top - containerRect.top + point.y * scaleY;

      const el = document.querySelector(`.milestone-${i}`) as HTMLElement;
      if (el) {
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
      }
    });

    ScrollTrigger.create({
      trigger: ".svg-section",
      start: "top 100",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        milestones.forEach((milestone, i) => {
          const el = document.querySelector(`.milestone-${i}`) as HTMLElement;
          if (!el) return;

          if (self.progress >= milestone.progress + REVEAL_DELAY) {
            gsap.to(el, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)" });
          } else {
            gsap.to(el, { opacity: 0, scale: 0, duration: 0.2 });
          }
        });
      }
    });

    // ===== FULLSCREEN STACKING CARDS =====
    const cardInners = gsap.utils.toArray<HTMLElement>(".card-inner");

    cardInners.forEach((card, i) => {
      // Last card doesn't need to animate out
      if (i === cardInners.length - 1) return;

      gsap.to(card, {
        scale: 0.85,
        ease: "none",
        scrollTrigger: {
          trigger: card.closest(".card-item"),
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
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

      <div className="h-auto svg-section bg-black mt-20">
        <div className="svg-container flex justify-center items-center -translate-x-[35%] relative">
          <div
            className="path-dot absolute w-12 h-12 bg-white rounded-full z-10 pointer-events-none"
            style={{ transform: "translate(-50%, -50%)" }}
          />

          {milestones.map((m, i) => (
            <div
              key={i}
              className={`milestone-${i} absolute z-20 opacity-0 scale-0 pointer-events-none`}
              style={{ transform: "translate(-50%, -50%)" }}
            >
              {/* Circle */}
              <div className="w-20 h-20 rounded-full translate-[-50%] bg-white" />

              {/* Label — alternate left/right */}
              <div className={`absolute top-0`}>
                <p className={` text-white font-bold text-3xl leading-none  ${m.alignment}`}>{m.year}</p>
                <div className="text-gray-400 text-xl translate-x-[8rem] -translate-y-10  relative flex">
                  <p className=" w-[30rem]">{m.text}</p>

                  <div className="w-[32rem] h-[24rem] bg-white top-1/2 -translate-y-1/2">

                  </div>
                </div>

              </div>
            </div>
          ))}

          <svg width="782" height="3297" viewBox="0 0 782 3297" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M99.5 6.74631C297.833 103.08 650.647 419.828 587.5 612.246C534.5 773.746 268 781.746 223 904.746C151.34 1100.62 656 1066.25 694 1203.25C751.705 1411.29 223 1330.25 223 1534.75C223 1778.25 759.246 1676.2 773.5 1893.25C784.5 2060.75 264 2110.25 245.5 2173.75C220.183 2260.65 737.422 2219.9 728.5 2376.25C718 2560.25 79 2401.36 593 2552.75C701.5 2584.7 194.5 2515.25 550.5 2603.25C773.5 2640.25 263 2654.75 524.5 2666.25C786 2677.75 520.579 2652.23 428 2746.75C237 2941.75 386.5 3289.25 0 3289.25" stroke="#FFFEFE" strokeWidth="15" />
          </svg>

        </div>
      </div>

      {/* STACKING CARDS */}
      <div className="cards-section">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`card-item card-${i} sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden`}
            style={{ zIndex: i + 1 }}
          >
            <div
              className="card-inner w-full h-full flex flex-col justify-between p-16 origin-top"
              style={{ backgroundColor: card.bg }}
            >
              <p className="text-sm uppercase tracking-widest text-white/50">{card.tag}</p>
              <div>
                <h2 className="text-[8rem] font-bold text-white leading-none">{card.title}</h2>
                <p className="text-white/60 text-2xl mt-6 max-w-2xl">{card.desc}</p>
              </div>
              <p className="text-white/30 text-sm">{`0${i + 1} / 0${cards.length}`}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

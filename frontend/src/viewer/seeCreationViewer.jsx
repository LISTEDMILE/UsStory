// import React, { useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import { apiFetch } from "../api/api";
// import { useParams } from "react-router-dom";
// import { MUSIC_MAP, THEME_MAP } from "../hub/hub";

// gsap.registerPlugin(ScrollTrigger);

// export default function SeeCreationViewer() {
//   const container = useRef(null);
//   const audioRef = useRef(null);

//   const [creation, setCreation] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [musicStarted, setMusicStarted] = useState(false);
//   const [showPass, setShowPass] = useState(true);
//   const [password, setPassword] = useState("");
//   const [passError, setPassError] = useState("");
//   const [passLoading, setPassLoading] = useState(false);

//   const { creationId } = useParams();

//   const fetchCreation = async () => {
//     const data = await apiFetch(`/viewer/creation/${creationId}`, {
//       method: "POST",
//     });

//     setCreation(data.creation);
//   };

//   const fetchCreationPass = async () => {
//     try {
//       setPassLoading(true);
//       setPassError("");

//       const data = await apiFetch(`/viewer/creation/${creationId}`, {
//         method: "POST",
//         body: JSON.stringify({ password }),
//       });

//       setCreation(data.creation);
//       setShowPass(false);
//     } catch (err) {
//       setPassError(err.message || "Wrong password");
//     } finally {
//       setPassLoading(false);
//     }
//   };

//   /* ================= FETCH STORY ================= */
//   React.useEffect(() => {
//     const fetchIsPrivate = async () => {
//       try {
//         const isPrivateData = await apiFetch(
//           `/viewer/isPrivate/${creationId}`,
//           {
//             method: "GET",
//           },
//         );

//         const isPrivate = isPrivateData.visibility === "private";

//         if (!isPrivate) {
//           setShowPass(false);
//           fetchCreation();
//         }
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchIsPrivate();
//   }, [creationId]);

//   /* ================= GSAP ================= */
//   useGSAP(
//     () => {
//       if (!creation) return;

//       gsap.to(".progress-bar", {
//         scaleX: 1,
//         ease: "none",
//         scrollTrigger: {
//           trigger: container.current,
//           start: "top top",
//           end: "bottom bottom",
//           scrub: true,
//         },
//       });

//       gsap.from(".timeline-line", {
//         scaleY: 0,
//         transformOrigin: "top center",
//         scrollTrigger: {
//           trigger: container.current,
//           start: "top top",
//           end: "bottom bottom",
//           scrub: true,
//         },
//       });

//       gsap.utils.toArray(".moment").forEach((el) => {
//         gsap.from(el, {
//           scrollTrigger: {
//             trigger: el,
//             start: "top 85%",
//             end: "top 40%",
//             scrub: 1,
//           },
//           y: 120,
//           opacity: 0,
//         });
//       });

//       let horizontalTween = gsap.to(".animateTimeline", {
//         x: "-100%",
//         ease: "none",
//         scrollTrigger: {
//           trigger: ".triggerAnimateTimeline",
//           start: "top 50%",
//           end: "bottom 70%",
//           scrub: 3,
//         },
//       });

//       gsap.utils.toArray(".moment").forEach((card) => {
//         gsap.fromTo(
//           card,
//           { scale: 0.85, opacity: 0.6 },
//           {
//             scale: 1,
//             opacity: 1,
//             ease: "power3.out",
//             scrollTrigger: {
//               trigger: card,
//               containerAnimation: horizontalTween,
//               start: "left center",
//               end: "right center",
//               scrub: 1,
//             },
//           },
//         );

//         // inner reveal animation
//         let innerTl = gsap.timeline({
//           scrollTrigger: {
//             trigger: card,
//             containerAnimation: horizontalTween,
//             start: "left center",
//             toggleActions: "play reverse play reverse",
//           },
//         });

//         innerTl
//           .from(card.querySelector(".innerTitle"), {
//             y: 40,
//             opacity: 0,
//             duration: 0.6,
//             ease: "power3.out",
//           })
//           .from(
//             card.querySelector(".innerDescription"),
//             {
//               y: 30,
//               opacity: 0,
//               duration: 0.6,
//               ease: "power3.out",
//             },
//             "-=0.4",
//           );
//         innerTl.from(
//           card.querySelector(".innerLine"),
//           {
//             y: "-100%",
//             opacity: 0,
//             duration: 0.6,
//             ease: "power3.out",
//           },
//           "-=0.4",
//         );
//         innerTl
//           .from(
//             card.querySelector(".innerDot"),
//             {
//               opacity: 0,
//               duration: 0.6,
//               ease: "power3.out",
//             },
//             "-=0.4",
//           )
//           .from(
//             card.querySelector(".innerDate"),
//             {
//               y: 40,
//               opacity: 0,
//               duration: 0.6,
//               ease: "power3.out",
//             },
//             "-=0.4",
//           )
//           .from(
//             card.querySelector(".innerImage"),
//             {
//               scale: 1.1,
//               opacity: 0,
//               duration: 0.6,
//               ease: "power3.out",
//             },
//             "-=0.4",
//           );
//       });

//       gsap.from(".headHeading", {
//         scrollTrigger: {
//           trigger: ".headTrigger",
//           start: "top 0%",
//           end: "top -80%",
//           scrub: 3,
//         },

//         x: "100vw",
//       });

//       gsap.to(".headHeading", {
//         opacity: 0,
//         scrollTrigger: {
//           trigger: ".headTrigger",
//           start: "top -150%",
//           end: "top -200%",
//           scrub: 3,
//         },
//       });

//       let tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: ".headTrigger",
//           start: "top -220%",
//           end: "top -350%",
//           scrub: 3,
//         },
//       });

//       tl.from(".headName", {
//         y: 50,
//         opacity: 0,
//       })

//         .to({}, { duration: 0.5 }) // 👈 THIS IS THE DELAY (hold)

//         .to(".headName", {
//           opacity: 0,
//         });

//       let tll = gsap.timeline({
//         scrollTrigger: {
//           trigger: ".headTrigger",
//           start: "top -320%",
//           end: "top -500%",
//           scrub: 3,
//         },
//       });

//       tll
//         .from(".headMessage", {
//           x: -50,
//           opacity: 0,
//         })

//         .to({}, { duration: 0.5 }) // 👈 THIS IS THE DELAY (hold)

//         .to(".headMessage", {
//           opacity: 0,
//         });

//       gsap.from(".closingPara", {
//         opacity: 0,
//         y: 30,
//         ease: "none",
//         scrollTrigger: {
//           trigger: ".parentClosingPara",
//           start: "top 40%",
//           duration: 0.6,
//           toggleActions: "play reverse play reverse",
//         },
//       });
//     },

//     { scope: container, dependencies: [creation] },
//   );

//   /* ================= STATES ================= */

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-black text-white">
//         <div className="text-center space-y-4">
//           <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-violet-400 border-t-transparent" />
//           <p className="text-neutral-400">Preparing something beautiful…</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-black text-red-400">
//         {error}
//       </div>
//     );
//   }

//   if (showPass) {
//     return (
//       <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 backdrop-blur-md">
//         <div className="w-[90vw] max-w-md bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 text-white shadow-2xl">
//           <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
//             This story is private
//           </h2>

//           <p className="text-center text-sm opacity-60 mb-8">
//             Enter the password to continue
//           </p>

//           <div className="space-y-4">
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter password..."
//               className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 outline-none text-white placeholder-white/40 transition"
//             />

//             {passError && (
//               <p className="text-red-400 text-sm text-center">{passError}</p>
//             )}

//             <button
//               onClick={fetchCreationPass}
//               disabled={passLoading}
//               className="w-full py-3 rounded-xl bg-white text-black font-medium hover:bg-neutral-200 transition disabled:opacity-60"
//             >
//               {passLoading ? "Unlocking..." : "Unlock Story"}
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!creation) return null;

//   const selectedTrack = MUSIC_MAP.find(
//     (track) => track.id === creation.musicMood,
//   );

//   const theme = THEME_MAP[creation.visualMood] || THEME_MAP.warm;

//   /* ================= UI ================= */
//   return (
//     <div
//       ref={container}
//       className={`min-h-screen bg-gradient-to-b ${theme.bg} ${theme.text}`}
//       style={{ "--accent": creation.accentColor }}
//     >
//       {selectedTrack && (
//         <div
//           className={`fixed inset-0 z-[999] flex items-center justify-center bg-black/90 cursor-pointer ${musicStarted && "hidden"}`}
//           onClick={() => {
//             const audio = audioRef.current;
//             if (!audio) return;

//             audio.volume = 0;
//             audio.play();

//             gsap.to(audio, {
//               volume: 0.6,
//               duration: 2,
//             });

//             gsap.to(".introOverlay", {
//               opacity: 0,
//               duration: 1,
//               onComplete: () => {
//                 document.querySelector(".introOverlay")?.remove();
//               },
//             });

//             setMusicStarted(true);
//           }}
//         >
//           <div className="introOverlay text-center text-white">
//             <p className="text-2xl mb-4">
//               A little story for {creation.recipientName}
//             </p>
//             <p className="text-sm opacity-60">Tap anywhere to begin</p>
//           </div>
//         </div>
//       )}

//       <div className="fixed top-0 left-0 z-50 h-1 w-full bg-white/10">
//         <div
//           className="progress-bar origin-left h-full scale-x-0"
//           style={{ background: creation.accentColor }}
//         />
//       </div>

//       <div className="pointer-events-none fixed inset-0 -z-10">
//         <div
//           className="absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full blur-3xl opacity-20"
//           style={{ background: creation.accentColor }}
//         />
//       </div>

//       {/* ===== MUSIC ===== */}
//       {selectedTrack && <audio ref={audioRef} src={selectedTrack.file} loop />}

//       {/* ===== HERO ===== */}
//       <section className="headTrigger relative h-[600vh]  flex justify-center  ">
//         <div className="scrollHint absolute flex top-50 flex-col items-center text-sm opacity-70">
//           <span className="mb-4 tracking-widest uppercase text-2xl">
//             Scroll Down Slowly...
//           </span>

//           <div className="w-14 h-25 border-2 border-current rounded-full flex justify-center">
//             <div className="w-2 h-6 bg-current rounded-full mt-4 animate-bounce" />
//           </div>
//         </div>

//         <div className="fixed flex justify-center items-center w-screen h-screen inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)]">
//           <h1 className="headHeading absolute fade-up text-5xl md:text-7xl font-bold max-w-[90vw] md:max-w-[80vw] mb-10 ">
//             {creation.title}
//           </h1>

//           <p
//             className="headName absolute  flex flex-col justify-center items-center gap-6 opacity-80 w-[80vw]
//   text-2xl md:text-3xl
//   tracking-[0.3em] uppercase
//   text-white/70"
//           >
//             For{" "}
//             <span
//               className="
//   text-xl md:text-7xl w-full text-wrap
//   font-light
//   text-white
//   tracking-wide"
//             >
//               {creation.recipientName}
//             </span>
//           </p>

//           <p className="headMessage absolute fade-up mt-10 w-[90vw] max-w-3xl text-md md:text-xl leading-relaxed">
//             {creation.message}
//           </p>
//         </div>

//         <div
//           className="fade-up  h-1 w-32 rounded-full"
//           style={{ background: creation.accentColor }}
//         />
//       </section>

//       {/* ===== TIMELINE ===== */}

//       <section className="triggerAnimateTimeline h-[5000px] ">
//         <div className="fixed flex w-screen h-[100dvh] justify-between items-center inset-0">
//           <div className="animateTimeline flex gap-80  translate-x-[100vw]">
//             {creation.timeline.map((moment, i) => {
//               return (
//                 <div key={i} className=" moment relative">
//                   {/* OUTER CONTAINER */}
//                   <div
//                     className={`no-scrollbar w-[95vw] md:w-[80vw] flex flex-col md:flex-row md:flex-row-reverse items-center rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.4)] overflow-hidden overflow-y-scroll max-h-[80dvh]`}
//                   >
//                     {/* CENTER LINE */}
//                     <div
//                       className="innerLine timeline-line absolute left-1/2 top-0 hidden h-[100%] w-[2px] -translate-x-1/2 md:block"
//                       style={{
//                         background: `linear-gradient(to bottom, transparent, ${creation.accentColor}, transparent)`,
//                         opacity: 0.4,
//                       }}
//                     />

//                     {/* CENTER DOT */}
//                     <div
//                       className="innerDot absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
//                       style={{
//                         background: creation.accentColor,
//                         boxShadow: `0 0 20px ${creation.accentColor}`,
//                       }}
//                     />

//                     <div className="w-full md:w-1/2 p-4 md:p-10 flex justify-center">
//                       {moment.images?.length > 0 ? (
//                         <div className="w-full h-[500px] overflow-hidden rounded-2xl">
//                           {moment.images.length === 1 ? (
//                             <img
//                               src={moment.images[0].url}
//                               className="innerImage w-full h-full object-cover rounded-2xl shadow-xl"
//                             />
//                           ) : (
//                             <div className="grid grid-cols-2 gap-2 w-full h-full">
//                               {moment.images.slice(0, 4).map((img, idx) => (
//                                 <img
//                                   key={idx}
//                                   src={img.url}
//                                   className="innerImage w-full h-full object-cover rounded-xl"
//                                 />
//                               ))}
//                               {moment.images.length > 4 && (
//                                 <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-2xl font-semibold">
//                                   +{moment.images.length - 4}
//                                 </div>
//                               )}
//                             </div>
//                           )}
//                         </div>
//                       ) : (
//                         <div className="w-full h-[500px] flex items-center justify-center rounded-2xl bg-white/5 text-white/40">
//                           No Image
//                         </div>
//                       )}
//                     </div>

//                     {/* TEXT SIDE */}
//                     <div className="w-full md:w-1/2 p-4 md:p-10">
//                       <h2 className="innerTitle text-3xl md:text-4xl font-semibold">
//                         {moment.title}
//                       </h2>

//                       <p className="innerDate mt-2 text-sm uppercase tracking-widest opacity-50">
//                         {moment.date}
//                       </p>

//                       <p className="innerDescription mt-6 text-md md:text-lg leading-relaxed opacity-90">
//                         {moment.description}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ===== CLOSING ===== */}
//       {creation.closingNote && (
//         <section className=" parentClosingPara flex min-h-[60vh] items-center justify-center px-6 text-center">
//           <div className="fade-up max-w-3xl">
//             <p className="closingPara text-md md:text-2xl italic opacity-90">
//               “{creation.closingNote}”
//             </p>
//           </div>
//         </section>
//       )}
//     </div>
//   );
// }

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { apiFetch } from "../api/api";
import { useParams } from "react-router-dom";
import { MUSIC_MAP, THEME_MAP } from "../hub/hub";

gsap.registerPlugin(ScrollTrigger);

export default function SeeCreationViewer() {
    const container = useRef(null);
    const audioRef = useRef(null);

    const [creation, setCreation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [musicStarted, setMusicStarted] = useState(false);
    const [showPass, setShowPass] = useState(true);
    const [password, setPassword] = useState("");
    const [passError, setPassError] = useState("");
    const [passLoading, setPassLoading] = useState(false);

    const { creationId } = useParams();

    const fetchCreation = async () => {
        const data = await apiFetch(`/viewer/creation/${creationId}`, {
            method: "POST",
        });

        setCreation(data.creation);
    };

    const fetchCreationPass = async () => {
        try {
            setPassLoading(true);
            setPassError("");

            const data = await apiFetch(`/viewer/creation/${creationId}`, {
                method: "POST",
                body: JSON.stringify({ password }),
            });

            setCreation(data.creation);
            setShowPass(false);
        } catch (err) {
            setPassError(err.message || "Wrong password");
        } finally {
            setPassLoading(false);
        }
    };

    /* ================= FETCH STORY ================= */
    React.useEffect(() => {
        const fetchIsPrivate = async () => {
            setLoading(true);
            try {
                const isPrivateData = await apiFetch(
                    `/viewer/isPrivate/${creationId}`,
                    {
                        method: "GET",
                    },
                );

                const isPrivate = isPrivateData.visibility === "private";

                if (!isPrivate) {
                    setShowPass(false);
                    await fetchCreation();
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchIsPrivate();
    }, [creationId]);

    /* ================= GSAP ================= */
    useGSAP(
        () => {
            if (!creation) return;

            gsap.to(".progress-bar", {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 4,
                },
            });

            gsap.from(".timeline-line", {
                scaleY: 0,
                transformOrigin: "top center",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 4,
                },
            });

            // Timeline horizontal glide: heavy scrub + wide horizontal travel
            let horizontalTween = gsap.to(".animateTimeline", {
                x: () => {
                    const el = document.querySelector(".animateTimeline");
                    return el
                        ? -(el.scrollWidth + window.innerWidth * 0.2)
                        : "-100%";
                },
                ease: "none",
                scrollTrigger: {
                    trigger: ".triggerAnimateTimeline",
                    start: "top 25%",
                    end: "bottom 75%",
                    scrub: 16,
                    invalidateOnRefresh: true,
                },
            });

            gsap.utils.toArray(".moment").forEach((card) => {
                gsap.fromTo(
                    card,
                    { scale: 0.88, opacity: 0.45 },
                    {
                        scale: 1,
                        opacity: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: horizontalTween,
                            start: "left 88%",
                            end: "left 30%",
                            scrub: 6,
                        },
                    },
                );

                let innerTl = gsap.timeline({
                    scrollTrigger: {
                        trigger: card,
                        containerAnimation: horizontalTween,
                        start: "left 85%",
                        end: "left 20%",
                        scrub: 5,
                    },
                });

                innerTl
                    .from(card.querySelector(".innerTitle"), {
                        y: 36,
                        opacity: 0,
                        duration: 1.1,
                        ease: "power2.out",
                    })
                    .from(
                        card.querySelector(".innerDescription"),
                        {
                            y: 28,
                            opacity: 0,
                            duration: 1.1,
                            ease: "power2.out",
                        },
                        "-=0.6",
                    )
                    .from(
                        card.querySelector(".innerLine"),
                        {
                            y: "-100%",
                            opacity: 0,
                            duration: 1.1,
                            ease: "power2.out",
                        },
                        "-=0.7",
                    )
                    .from(
                        card.querySelector(".innerDot"),
                        {
                            opacity: 0,
                            scale: 0.5,
                            duration: 0.9,
                            ease: "power2.out",
                        },
                        "-=0.7",
                    )
                    .from(
                        card.querySelector(".innerDate"),
                        {
                            y: 30,
                            opacity: 0,
                            duration: 1,
                            ease: "power2.out",
                        },
                        "-=0.6",
                    )
                    .from(
                        card.querySelector(".innerImage"),
                        {
                            scale: 1.08,
                            opacity: 0,
                            duration: 1.2,
                            ease: "power2.out",
                        },
                        "-=0.8",
                    );
            });

            // Hero Heading: long travel & slow scrub
            gsap.from(".headHeading", {
                scrollTrigger: {
                    trigger: ".headTrigger",
                    start: "top 0%",
                    end: "top -320%",
                    scrub: 15,
                },
                x: "100vw",
            });

            gsap.to(".headHeading", {
                opacity: 0,
                scrollTrigger: {
                    trigger: ".headTrigger",
                    start: "top -460%",
                    end: "top -660%",
                    scrub: 15,
                },
            });

            // Recipient Name: slow reveal, long hold, slow fade
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".headTrigger",
                    start: "top -720%",
                    end: "top -1260%",
                    scrub: 15,
                },
            });

            tl.from(".headName", {
                y: 45,
                opacity: 0,
                duration: 1.2,
            })
                .to({}, { duration: 3.5 })
                .to(".headName", {
                    opacity: 0,
                    duration: 1.2,
                });

            // Opening Message: slow reveal, long hold, slow fade
            let tll = gsap.timeline({
                scrollTrigger: {
                    trigger: ".headTrigger",
                    start: "top -1320%",
                    end: "top -1950%",
                    scrub: 15,
                },
            });

            tll.from(".headMessage", {
                x: -45,
                opacity: 0,
                duration: 1.2,
            })
                .to({}, { duration: 3.8 })
                .to(".headMessage", {
                    opacity: 0,
                    duration: 1.2,
                });

            // Closing Note: stretched scroll range & heavy scrub
            gsap.from(".closingPara", {
                opacity: 0,
                y: 30,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".parentClosingPara",
                    start: "top 85%",
                    end: "top 15%",
                    scrub: 8,
                },
            });
        },
        { scope: container, dependencies: [creation] },
    );

    /* ================= STATES ================= */

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black text-white">
                <div className="text-center space-y-4">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-violet-400 border-t-transparent" />
                    <p className="text-neutral-400">
                        Preparing something beautiful…
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black text-red-400">
                {error}
            </div>
        );
    }

    if (showPass) {
        return (
            <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 backdrop-blur-md">
                <div className="w-[90vw] max-w-md bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 text-white shadow-2xl">
                    <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
                        This story is private
                    </h2>

                    <p className="text-center text-sm opacity-60 mb-8">
                        Enter the password to continue
                    </p>

                    <div className="space-y-4">
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password..."
                            className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-white/40 outline-none text-white placeholder-white/40 transition"
                        />

                        {passError && (
                            <p className="text-red-400 text-sm text-center">
                                {passError}
                            </p>
                        )}

                        <button
                            onClick={fetchCreationPass}
                            disabled={passLoading}
                            className="w-full py-3 rounded-xl bg-white text-black font-medium hover:bg-neutral-200 transition disabled:opacity-60"
                        >
                            {passLoading ? "Unlocking..." : "Unlock Story"}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!creation) return <div className={`min-h-screen bg-black`} />;

    const selectedTrack = MUSIC_MAP.find(
        (track) => track.id === creation.musicMood,
    );

    const theme = THEME_MAP[creation.visualMood] || THEME_MAP.warm;

    /* ================= UI ================= */
    return (
        <div
            ref={container}
            className={`min-h-screen bg-gradient-to-b ${theme.bg} ${theme.text}`}
            style={{ "--accent": creation.accentColor }}
        >
            {selectedTrack && (
                <div
                    className={`fixed inset-0 z-[999] flex items-center justify-center bg-black/90 cursor-pointer ${musicStarted && "hidden"}`}
                    onClick={() => {
                        const audio = audioRef.current;
                        if (!audio) return;

                        audio.volume = 0;
                        audio.play();

                        gsap.to(audio, {
                            volume: 0.6,
                            duration: 2,
                        });

                        gsap.to(".introOverlay", {
                            opacity: 0,
                            duration: 1,
                            onComplete: () => {
                                document
                                    .querySelector(".introOverlay")
                                    ?.remove();
                            },
                        });

                        setMusicStarted(true);
                    }}
                >
                    <div className="introOverlay text-center text-white">
                        <p className="text-2xl mb-4">
                            A little story for {creation.recipientName}
                        </p>
                        <p className="text-sm opacity-60">
                            Tap anywhere to begin
                        </p>
                    </div>
                </div>
            )}

            <div className="fixed top-0 left-0 z-50 h-1 w-full bg-white/10">
                <div
                    className="progress-bar origin-left h-full scale-x-0"
                    style={{ background: creation.accentColor }}
                />
            </div>

            <div className="pointer-events-none fixed inset-0 -z-10">
                <div
                    className="absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full blur-3xl opacity-20"
                    style={{ background: creation.accentColor }}
                />
            </div>

            {/* ===== MUSIC ===== */}
            {selectedTrack && (
                <audio ref={audioRef} src={selectedTrack.file} loop />
            )}

            {/* ===== HERO ===== */}
            <section className="headTrigger relative h-[2200vh] flex justify-center">
                {" "}
                <div className="scrollHint absolute flex top-50 flex-col items-center text-sm opacity-70">
                    <span className="mb-4 tracking-widest uppercase text-2xl">
                        Scroll Down Slowly...
                    </span>

                    <div className="w-14 h-25 border-2 border-current rounded-full flex justify-center">
                        <div className="w-2 h-6 bg-current rounded-full mt-4 animate-bounce" />
                    </div>
                </div>
                <div className="fixed flex justify-center items-center w-screen h-screen inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)]">
                    <h1 className="headHeading absolute fade-up text-5xl md:text-7xl font-bold max-w-[90vw] md:max-w-[80vw] mb-10 ">
                        {creation.title}
                    </h1>

                    <p
                        className="headName absolute  flex flex-col justify-center items-center gap-6 opacity-80 w-[80vw]
  text-2xl md:text-3xl 
  tracking-[0.3em] uppercase 
  text-white/70"
                    >
                        For{" "}
                        <span
                            className="
  text-xl md:text-7xl w-full text-wrap
  font-light 
  text-white 
  tracking-wide"
                        >
                            {creation.recipientName}
                        </span>
                    </p>

                    <p className="headMessage absolute fade-up mt-10 w-[90vw] max-w-3xl text-md md:text-xl leading-relaxed">
                        {creation.message}
                    </p>
                </div>
                <div
                    className="fade-up  h-1 w-32 rounded-full"
                    style={{ background: creation.accentColor }}
                />
            </section>

            {/* ===== TIMELINE ===== */}

            <section
                className="triggerAnimateTimeline"
                style={{
                    height: `${Math.max(14000, (creation.timeline?.length || 1) * 6000)}px`,
                }}
            >
                <div className="fixed flex w-screen h-[100dvh] justify-between items-center inset-0">
                    <div className="animateTimeline flex gap-80  translate-x-[100vw]">
                        {creation.timeline.map((moment, i) => {
                            return (
                                <div key={i} className=" moment relative">
                                    {/* OUTER CONTAINER */}
                                    <div
                                        className={`no-scrollbar p-4 w-[85vw] md:w-[80vw] flex flex-col md:flex-row md:flex-row-reverse items-center rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.4)] overflow-hidden overflow-y-scroll max-h-[80dvh]`}
                                    >
                                        {/* CENTER LINE */}
                                        <div
                                            className="innerLine timeline-line absolute left-1/2 top-0 hidden h-[100%] w-[2px] -translate-x-1/2 md:block"
                                            style={{
                                                background: `linear-gradient(to bottom, transparent, ${creation.accentColor}, transparent)`,
                                                opacity: 0.4,
                                            }}
                                        />

                                        {/* CENTER DOT */}
                                        <div
                                            className="innerDot absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
                                            style={{
                                                background:
                                                    creation.accentColor,
                                                boxShadow: `0 0 20px ${creation.accentColor}`,
                                            }}
                                        />

                                        {/* IMAGE SIDE */}
                                        <div className="w-full md:w-1/2 p-3 pb-1 md:p-10 flex justify-center items-center shrink-0">
                                            {moment.images?.length > 0 ? (
                                                moment.images.length === 1 ? (
                                                    <div className="aspect-square h-[180px] sm:h-[210px] md:h-[280px] w-auto overflow-hidden rounded-xl md:rounded-2xl shadow-xl">
                                                        <img
                                                            src={
                                                                moment.images[0]
                                                                    .url
                                                            }
                                                            alt={
                                                                moment.title ||
                                                                ""
                                                            }
                                                            className="innerImage w-full h-full object-cover"
                                                        />
                                                    </div>
                                                ) : (
                                                    <div className="relative w-full h-[180px] sm:h-[220px] md:h-[300px] overflow-hidden rounded-xl md:rounded-2xl">
                                                        <div className="relative grid grid-cols-2 gap-1.5 md:gap-2 w-full h-full">
                                                            {moment.images
                                                                .slice(0, 4)
                                                                .map(
                                                                    (
                                                                        img,
                                                                        idx,
                                                                    ) => (
                                                                        <img
                                                                            key={
                                                                                idx
                                                                            }
                                                                            src={
                                                                                img.url
                                                                            }
                                                                            alt=""
                                                                            className="innerImage w-full h-full object-cover rounded-lg md:rounded-xl"
                                                                        />
                                                                    ),
                                                                )}
                                                            {moment.images
                                                                .length > 4 && (
                                                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-lg md:text-2xl font-semibold">
                                                                    +
                                                                    {moment
                                                                        .images
                                                                        .length -
                                                                        4}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )
                                            ) : (
                                                <div className="w-full h-[140px] md:h-[300px] flex items-center justify-center rounded-xl md:rounded-2xl bg-white/5 text-white/40 text-sm md:text-base">
                                                    No Image
                                                </div>
                                            )}
                                        </div>

                                        {/* TEXT SIDE */}
                                        <div className="w-full md:w-1/2 p-4 md:p-10">
                                            <h2 className="innerTitle text-3xl md:text-4xl font-semibold">
                                                {moment.title}
                                            </h2>

                                            <p className="innerDate mt-2 text-sm uppercase tracking-widest opacity-50">
                                                {moment.date}
                                            </p>

                                            <p className="innerDescription mt-6 text-md md:text-lg leading-relaxed opacity-90">
                                                {moment.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ===== CLOSING ===== */}
            {creation.closingNote && (
                <section className=" parentClosingPara flex min-h-[60vh] items-center justify-center px-6 mt-96 text-center">
                    <div className="fade-up max-w-3xl">
                        <p className="closingPara text-md md:text-2xl italic opacity-90">
                            “{creation.closingNote}”
                        </p>
                    </div>
                </section>
            )}
        </div>
    );
}

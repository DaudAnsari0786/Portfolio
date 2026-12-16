import React, { useState, useEffect, useRef, memo, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import img1 from "/public/img1.jpeg";
import { ArrowDownToDot, ArrowRight, Sparkles } from "lucide-react";

// ── Lazy-load section components ──
const About = lazy(() => import("./About"));
const Projects = lazy(() => import("./Project"));
const Service = lazy(() => import("./Service"));
const Skills = lazy(() => import("./Skills"));
const Contact = lazy(() => import("./Contact"));

// ── Animation variants ──
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, x: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const sectionZoom = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const handleKnowMoreClick = () => {
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  });
};

/**
 * LazySection
 */
const LazySection = memo(({ children, placeholderHeight = "80vh" }) => {
  const ref = useRef(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (shouldMount) return;

    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldMount(true);
            observer.disconnect();
          }
        });
      },
      {
        root: null,
        rootMargin: "300px 0px",
        threshold: 0.01,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount]);

  return (
    <div
      ref={ref}
      style={{ minHeight: shouldMount ? undefined : placeholderHeight }}
    >
      {shouldMount ? (
        <motion.div
          variants={sectionZoom}
          initial="hidden"
          animate="visible"
          style={{ willChange: "transform, opacity" }}
        >
          <Suspense
            fallback={
              <div className="w-full h-[50vh] flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-indigo-500 animate-spin" />
              </div>
            }
          >
            {children}
          </Suspense>
        </motion.div>
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-indigo-500 animate-spin" />
        </div>
      )}
    </div>
  );
});
LazySection.displayName = "LazySection";

// ── Typing roles ──
const ROLES = [
  "Frontend Developer",
  "React.js Enthusiast",
  "UI/UX Focused",
  "Problem Solver",
];

const STATS = [
  { value: "2026", label: "BCA Graduate" },
  { value: "71%", label: "Graduation Score" },
  { value: "5+", label: "Core Skills" },
];

// ── TECH_BADGES ──
const TECH_BADGES = [
  { name: "HTML", icon: "🌐", category: "Markup", position: "top-4 -left-6 md:-left-7", floatDirection: -15 },
  { name: "Vanilla CSS", icon: "🎨", category: "Styling", position: "bottom-1/3 -left-6 md:-left-16", floatDirection: 15 },
  { name: "JavaScript", icon: "⚡", category: "Language", position: "bottom-2/3 -right-6 md:-right-16", floatDirection: 15 },
  { name: "React.js", icon: "⚛️", category: "Library", position: "bottom-8 -right-6 md:-right-16", floatDirection: 15 },
  { name: "Tailwind CSS", icon: "🌊", category: "Framework", position: "-bottom-6 left-1/2 -translate-x-1/2", floatDirection: -10 },
];

const BADGE_COLORS = ["#3b82f6", "#22d3ee", "#facc15", "#61dafb", "#06b6d4"];

// ── Orbiting balls around the profile image ──
// Places balls at exact angles matching your screenshot, then rotates 360° forever
const ORBIT_BALLS = [
  { startAngle: -60, duration: 16, size: 12, color: "#818cf8" }, // top-left
  { startAngle: 170, duration: 22, size: 10, color: "#a78bfa" }, // mid-left
  { startAngle: 15,  duration: 18, size: 12, color: "#818cf8" }, // top-right
  { startAngle: 65,  duration: 26, size: 11, color: "#a78bfa" }, // mid-right
  { startAngle: 135, duration: 20, size: 12, color: "#818cf8" }, // bottom-left
];

// ── Typewriter hook ──
const useTypewriter = (words, typingSpeed = 80, deletingSpeed = 40, pause = 1200) => {
  const [displayText, setDisplayText] = useState("");
  const stateRef = useRef({ index: 0, text: "", isDeleting: false });

  useEffect(() => {
    let timeout;
    const tick = () => {
      const { index, text, isDeleting } = stateRef.current;
      const current = words[index % words.length];

      if (!isDeleting && text === current) {
        timeout = setTimeout(() => {
          stateRef.current.isDeleting = true;
          tick();
        }, pause);
      } else if (isDeleting && text === "") {
        stateRef.current.isDeleting = false;
        stateRef.current.index = (index + 1) % words.length;
        tick();
      } else {
        timeout = setTimeout(() => {
          const nextText = isDeleting
            ? current.substring(0, text.length - 1)
            : current.substring(0, text.length + 1);
          stateRef.current.text = nextText;
          setDisplayText(nextText);
          tick();
        }, isDeleting ? deletingSpeed : typingSpeed);
      }
    };
    tick();
    return () => clearTimeout(timeout);
  }, [words, typingSpeed, deletingSpeed, pause]);

  return displayText;
};

/**
 * FastSmoothScroll
 */
const FastSmoothScroll = () => {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let lenis;
    let rafId;
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;

      lenis = new Lenis({
        lerp: 0.14,
        duration: 0.9,
        smoothWheel: true,
        syncTouch: true,
        wheelMultiplier: 1.15,
        touchMultiplier: 1.6,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        autoRaf: false,
      });

      window.__lenis = lenis;

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) {
        lenis.destroy();
        window.__lenis = null;
      }
    };
  }, []);

  return null;
};

const Home = () => {
  const typedRole = useTypewriter(ROLES);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const cached = new Image();
    cached.src = img1;
    if (cached.complete && cached.naturalWidth > 0) {
      setImageLoaded(true);
      return;
    }

    const img = new Image();
    img.src = img1;
    img.decoding = "async";
    img.fetchPriority = "high";
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* ── PURE CSS 360° ORBIT KEYFRAMES (Guaranteed to work) ── */}
      <style>{`
        @keyframes spin360 {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulseBall {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.4); opacity: 1; }
        }
      `}</style>

      <FastSmoothScroll />

      <link rel="preload" as="image" href={img1} fetchPriority="high" />

      {/* Grid backdrop */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.07] z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, #000 40%, transparent 100%)",
        }}
      />

      {/* Animated background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{ x: [0, 80, 0], y: [0, -40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-2xl will-change-transform"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-2xl will-change-transform"
        />
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -60, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-2xl will-change-transform"
        />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 px-6 md:px-15 pt-16 md:pt-24 pb-20 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-20 items-center pt-20 sm:pt-0">
          {/* Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative flex justify-center items-center order-1 md:order-2"
            style={{ willChange: "transform, opacity" }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Rotating conic glow */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full opacity-40 will-change-transform"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, #6366f1 90deg, transparent 180deg, #a855f7 270deg, transparent 360deg)",
                  filter: "blur(24px)",
                }}
              />

              {/* Rotating border rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-slate-800 will-change-transform"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-6 rounded-full border border-slate-800 will-change-transform"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-15 rounded-full border border-indigo-500/20 will-change-transform"
              />

              {/* Pulsing center glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-40 h-40 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 blur-2xl opacity-50 will-change-transform"
                />
              </div>

              {/* Floating profile image */}
              <div className="absolute inset-8 md:inset-10 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-full h-full rounded-full overflow-hidden border-4 border-slate-800 bg-gradient-to-br from-slate-800 to-slate-900 will-change-transform"
                >
                  {!imageLoaded && (
                    <div className="absolute inset-0 bg-slate-800 animate-pulse" />
                  )}
                  <img
                    src={img1}
                    alt="Abu Bakar Ansari"
                    width="400"
                    height="400"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onLoad={() => setImageLoaded(true)}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${
                      imageLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </motion.div>
              </div>

              {/* ── SMALL BALLS ROTATING 360° NON-STOP ── */}
              {ORBIT_BALLS.map((ball, i) => (
                <div
                  key={i}
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    animation: `spin360 ${ball.duration}s linear infinite`,
                    transform: `rotate(${ball.startAngle}deg)`,
                    willChange: "transform",
                  }}
                >
                  {/* Radius offset — placed at top center of the circle */}
                  <div
                    className="absolute left-1/2 top-0 -translate-x-1/2"
                    style={{ marginTop: 18 }}
                  >
                    {/* Pulsing glowing ball */}
                    <div
                      className="rounded-full"
                      style={{
                        width: ball.size,
                        height: ball.size,
                        backgroundColor: ball.color,
                        boxShadow: `0 0 10px ${ball.color}, 0 0 22px ${ball.color}90`,
                        animation: `pulseBall ${2.2 + i * 0.4}s ease-in-out infinite`,
                      }}
                    />
                  </div>
                </div>
              ))}

              {/* ── FLOATING TECH BADGES ── */}
              {TECH_BADGES.map((badge, i) => {
                const color = BADGE_COLORS[i % BADGE_COLORS.length];
                const delay = i * 0.5;

                return (
                  <motion.div
                    key={badge.name}
                    animate={{
                      y: [0, badge.floatDirection, 0],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      y: {
                        duration: 4 + i * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay,
                      },
                      scale: {
                        duration: 3 + i * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay,
                      },
                    }}
                    whileHover={{
                      scale: 1.1,
                      borderColor: color,
                      boxShadow: `0 0 20px ${color}40`,
                    }}
                    className={`absolute ${badge.position} rounded-xl border border-slate-800 bg-slate-900/90 backdrop-blur px-3 py-1.5 md:px-4 md:py-2 shadow-lg z-10 transition-colors will-change-transform cursor-default`}
                  >
                    <div className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{
                          duration: 3 + i * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay,
                        }}
                        className="text-base md:text-xl inline-block"
                      >
                        {badge.icon}
                      </motion.span>
                      <div>
                        <p className="text-[10px] md:text-xs font-semibold whitespace-nowrap">
                          {badge.name}
                        </p>
                        <p className="text-[9px] md:text-[10px] text-slate-500">
                          {badge.category}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 md:order-1"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/50 backdrop-blur px-5 py-2.5 text-sm text-slate-300 mb-6"
            >
              <Sparkles size={20} color="green" className="text-indigo-400 animate-pulse" />
              <span className="text-slate-200 font-medium">
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="section-title"
              style={{ textAlign: "left" }}
            >
              Hii, I am{" "}
              <span className="section-gradient-text">Abu Bakar Ansari</span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-xl md:text-2xl font-semibold text-slate-300 mb-6 min-h-[2rem]"
            >
              I am a{" "}
              <span className="text-blue-500">
                {typedRole}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block ml-0.5 text-blue-500"
                >
                  |
                </motion.span>
              </span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-400 max-w-xl mb-8 leading-relaxed"
            >
              Hi! I'm Abu Bakar Ansari, and i am a passionate front-end
              developer specializing in translating design concepts into
              seamless and interactive web experiences using HTML. CSS,
              JavaScript,React.Js and Tailwind Css. Crafting beautiful,
              responsive, and user-friendly web experiences with modern
              technologies. Passionate about turning ideas into reality through
              clean code and creative design.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 blur-lg opacity-60 group-hover:opacity-100 transition-opacity" />
                <Link
                  to="/projects"
                  onClick={handleKnowMoreClick}
                  className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25"
                >
                  View my work
                  <ArrowRight />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  onClick={handleKnowMoreClick}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-7 py-3.5 text-sm font-semibold hover:bg-[#111827] hover:border-blue-500/50 transition-colors text-gray-200"
                >
                  Get in touch
                </Link>
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-6">
              {STATS.map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -4 }}
                  className="border-l-2 border-blue-500/40 pl-4"
                >
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="hidden md:flex justify-center mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-gray-500"
          >
            <Link
              to="/about"
              onClick={handleKnowMoreClick}
              className="hover:text-blue-500 transition-colors"
            >
              <ArrowDownToDot />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Lazy-loaded sections ── */}
      <div className="relative">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-24 md:h-32 bg-gradient-to-b from-slate-950 via-slate-950/70 to-transparent z-20" />

        <LazySection placeholderHeight="80vh"><About /></LazySection>
        <LazySection placeholderHeight="80vh"><Projects /></LazySection>
        <LazySection placeholderHeight="80vh"><Service /></LazySection>
        <LazySection placeholderHeight="80vh"><Skills /></LazySection>
        <LazySection placeholderHeight="80vh"><Contact /></LazySection>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 md:h-32 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent z-20" />
      </div>
    </div>
  );
};

export default Home;
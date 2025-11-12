import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Instagram,
  ExternalLink,
  Terminal,
  Layers,
  Cpu,
  Menu,
  X,
} from "lucide-react";
import image from "../assets/WhatsApp Image 2025-11-12 at 09.43.37_8ddeaaab.jpg";
import learnat from "../assets/learnAt-removebg-preview.png"
import takrum from "../assets/Screenshot_2024-10-26_152034-removebg-preview.png"
import { FaReact, FaNodeJs, FaDocker, FaGitAlt, FaAws } from "react-icons/fa";
import {
  SiMongodb,
  SiPostgresql,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiExpress,
  SiHtml5,
  SiCss3
} from "react-icons/si";

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouse = (e: MouseEvent) =>
      setMousePos({ x: e.clientX, y: e.clientY });

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouse);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  const socialLinks = [
    {
      icon: <Linkedin className="w-6 h-6" />,
      url: "https://www.linkedin.com/in/adarshkpmoothedath",
    },
    {
      icon: <Github className="w-6 h-6" />,
      url: "https://github.com/Adarsh6282",
    },
    {
      icon: <Instagram className="w-6 h-6" />,
      url: "https://www.instagram.com/___ad4rsh_",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      url: "mailto:kpadarsh41@gmail.com",
    },
  ];

  const projects = [
    {
      id: 1,
      title: "LearnAt",
      subtitle: "E-Learning Platform",
      description:
        "Comprehensive e-learning platform with course management, interactive learning, and progress tracking.",
      tech: ["React", "Node.js", "MongoDB", "WebRTC"],
      image: learnat,
      link: "https://github.com/adarsh6282/LearnAt---E-Learning-Platform",
      accentColor: "#3b82f6",
    },
    {
      id: 2,
      title: "Takrum",
      subtitle: "E-Commerce",
      description:
        "Modern footwear marketplace with seamless shopping experience and secure payment integration.",
      tech: ["Express", "EJS", "PostgreSQL", "Razorpay"],
      image: takrum,
      link: "https://github.com/adarsh6282/ecommerce",
      accentColor: "#a855f7",
    },
  ];

  const skills = {
    frontend: [
      { name: "React", icon: <FaReact className="text-sky-400 w-6 h-6" /> },
      {
        name: "TypeScript",
        icon: <SiTypescript className="text-blue-500 w-6 h-6" />,
      },
      {
        name: "JavaScript",
        icon: <SiJavascript className="text-yellow-400 w-6 h-6" />,
      },
      {
        name: "Tailwind",
        icon: <SiTailwindcss className="text-cyan-400 w-6 h-6" />,
      },
      {
        name: "HTML",
        icon: <SiHtml5 className="text-orange-500 text-xl fa-brands fa-html5"></SiHtml5>,
      },
      {
        name: "CSS",
        icon: <SiCss3 className="text-blue-500 text-xl fa-brands fa-css3-alt"></SiCss3>,
      },
    ],
    backend: [
      {
        name: "Node.js",
        icon: <FaNodeJs className="text-green-500 w-6 h-6" />,
      },
      {
        name: "Express",
        icon: <SiExpress className="text-gray-400 w-6 h-6" />,
      },
      {
        name: "MongoDB",
        icon: <SiMongodb className="text-green-600 w-6 h-6" />,
      },
      {
        name: "PostgreSQL",
        icon: <SiPostgresql className="text-sky-600 w-6 h-6" />,
      },
    ],
    tools: [
      { name: "Git", icon: <FaGitAlt className="text-orange-500 w-6 h-6" /> },
      { name: "Docker", icon: <FaDocker className="text-blue-400 w-6 h-6" /> },
      { name: "AWS", icon: <FaAws className="text-yellow-400 w-6 h-6" /> },
      {
        name: "Postman",
        icon: (
          <img
            src="https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg"
            className="w-6 h-6"
            alt="Postman"
          />
        ),
      },
    ],
  };

  return (
    <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white min-h-screen">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
            transform: `perspective(500px) rotateX(60deg) translateY(${
              scrollY * 0.5
            }px)`,
          }}
        />
      </div>

      {/* Floating Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-purple-500 rounded-full filter blur-[120px] opacity-20"
          style={{
            left: `${30 + mousePos.x * 0.02}%`,
            top: `${20 + mousePos.y * 0.02}%`,
            transition: "all 0.3s ease-out",
          }}
        />
        <div
          className="absolute w-96 h-96 bg-blue-500 rounded-full filter blur-[120px] opacity-20"
          style={{
            right: `${20 + mousePos.x * 0.01}%`,
            bottom: `${30 + mousePos.y * 0.01}%`,
            transition: "all 0.3s ease-out",
          }}
        />
      </div>

      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrollY > 50
            ? (isDark ? "bg-slate-950/80" : "bg-white/80") +
              " backdrop-blur-2xl shadow-xl border-b border-purple-500/20"
            : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="text-2xl font-black">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              {"<AKP />"}
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-10 items-center">
            {["Home", "About", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`${
                  isDark
                    ? "text-gray-300 hover:text-white"
                    : "text-gray-600 hover:text-gray-900"
                } transition-colors relative group`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-3 rounded-xl ${
                isDark
                  ? "bg-white/10 hover:bg-white/20"
                  : "bg-gray-900/10 hover:bg-gray-900/20"
              } transition-all hover:scale-110`}
              aria-label="Toggle theme"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div
            className={`md:hidden ${
              isDark ? "bg-slate-950/95" : "bg-white/95"
            } backdrop-blur-xl border-t border-purple-500/20`}
          >
            <nav className="flex flex-col p-6 gap-4">
              {["Home", "About", "Projects", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`${
                    isDark
                      ? "text-gray-300 hover:text-white"
                      : "text-gray-600 hover:text-gray-900"
                  } transition-colors text-lg`}
                  onClick={() => setMobileMenu(false)}
                >
                  {item}
                </a>
              ))}
              <button
                onClick={() => setIsDark(!isDark)}
                className={`text-left ${
                  isDark ? "text-gray-300" : "text-gray-600"
                } text-lg`}
              >
                {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6 pt-20 relative"
      >
        <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full backdrop-blur-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span
                className={`text-sm ${
                  isDark ? "text-purple-300" : "text-purple-600"
                }`}
              >
                Available for work
              </span>
            </div>

            <div>
              <h1 className="text-6xl md:text-8xl font-black leading-none mb-4">
                ADARSH
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 animate-gradient">
                  KP
                </span>
              </h1>
              <p className="text-2xl md:text-3xl text-gray-400 font-light">
                FullStack Developer
              </p>
            </div>

            <p
              className={`text-lg ${
                isDark ? "text-gray-400" : "text-gray-600"
              } leading-relaxed max-w-xl`}
            >
              Crafting exceptional digital experiences with modern technologies.
              Specialized in building scalable web applications with repository
              pattern.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-105"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className={`px-8 py-4 ${
                  isDark ? "bg-white/5" : "bg-gray-900/5"
                } backdrop-blur-sm border ${
                  isDark ? "border-white/10" : "border-gray-900/10"
                } rounded-xl font-semibold ${
                  isDark ? "hover:bg-white/10" : "hover:bg-gray-900/10"
                } transition-all`}
              >
                Let's Talk
              </a>
            </div>

            <div className="flex gap-4 pt-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 ${
                    isDark ? "bg-white/5" : "bg-gray-900/5"
                  } backdrop-blur-sm border ${
                    isDark ? "border-white/10" : "border-gray-900/10"
                  } rounded-xl ${
                    isDark ? "hover:bg-white/10" : "hover:bg-gray-900/10"
                  } hover:scale-110 hover:-rotate-6 transition-all`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              {/* Hexagon Container */}
              <div className="relative w-96 h-96">
                {/* Rotating Hexagon Border */}
                <svg
                  className="absolute inset-0 w-full h-full animate-spin-slow"
                  viewBox="0 0 100 100"
                >
                  <defs>
                    <linearGradient
                      id="grad1"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        style={{ stopColor: "#a855f7", stopOpacity: 1 }}
                      />
                      <stop
                        offset="100%"
                        style={{ stopColor: "#ec4899", stopOpacity: 1 }}
                      />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="50 1 95 25 95 75 50 99 5 75 5 25"
                    fill="none"
                    stroke="url(#grad1)"
                    strokeWidth="0.5"
                  />
                </svg>

                {/* Profile Circle with Image */}
                <div
                  className={`absolute inset-8 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl border ${
                    isDark ? "border-white/10" : "border-gray-900/10"
                  } flex items-center justify-center overflow-hidden`}
                >
                  <img
                    src={image}
                    alt="Adarsh k p"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                      const parent = target.parentElement;
                      if (parent) {
                        const fallback = document.createElement("div");
                        fallback.className = "text-9xl";
                        fallback.textContent = "👨‍💻";
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                </div>

                {/* Floating Tech Icons */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl animate-float">
                  <Terminal className="w-8 h-8" />
                </div>
                <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl animate-float-delayed">
                  <Layers className="w-8 h-8" />
                </div>
                <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-xl animate-float-slow">
                  <Cpu className="w-8 h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                Tech Stack
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div
              className={`group p-8 ${
                isDark ? "bg-white/5" : "bg-white/80"
              } backdrop-blur-xl border ${
                isDark ? "border-white/10" : "border-gray-200"
              } rounded-3xl ${
                isDark ? "hover:bg-white/10" : "hover:bg-white"
              } transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20`}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                <Terminal className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-3">
                {skills.frontend.map((skill, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all hover:scale-105 ${
                      isDark
                        ? "bg-blue-500/10 border-blue-500/20 text-blue-300"
                        : "bg-blue-50 border-blue-200 text-blue-800"
                    }`}
                  >
                    {skill.icon}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div
              className={`group p-8 ${
                isDark ? "bg-white/5" : "bg-white/80"
              } backdrop-blur-xl border ${
                isDark ? "border-white/10" : "border-gray-200"
              } rounded-3xl ${
                isDark ? "hover:bg-white/10" : "hover:bg-white"
              } transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-pink-500/20`}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                <Layers className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Backend</h3>
              <div className="flex flex-wrap gap-3">
                {skills.backend.map((skill, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all hover:scale-105 ${
                      isDark
                        ? "bg-purple-500/10 border-purple-500/20 text-purple-300"
                        : "bg-purple-50 border-purple-200 text-purple-800"
                    }`}
                  >
                    {skill.icon}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & DevOps */}
            <div
              className={`group p-8 ${
                isDark ? "bg-white/5" : "bg-white/80"
              } backdrop-blur-xl border ${
                isDark ? "border-white/10" : "border-gray-200"
              } rounded-3xl ${
                isDark ? "hover:bg-white/10" : "hover:bg-white"
              } transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/20`}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                <Cpu className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Tools & DevOps</h3>
              <div className="flex flex-wrap gap-3">
                {skills.tools.map((skill, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all hover:scale-105 ${
                      isDark
                        ? "bg-orange-500/10 border-orange-500/20 text-orange-300"
                        : "bg-orange-50 border-orange-200 text-orange-800"
                    }`}
                  >
                    {skill.icon}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                Featured Projects
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`group relative ${
                  isDark ? "bg-white/5" : "bg-white/80"
                } backdrop-blur-xl border ${
                  isDark ? "border-white/10" : "border-gray-200"
                } rounded-3xl overflow-hidden ${
                  isDark ? "hover:bg-white/10" : "hover:bg-white"
                } transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl`}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                style={{
                  boxShadow:
                    hoveredProject === project.id
                      ? `0 20px 60px ${project.accentColor}40`
                      : "none",
                }}
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-fit transition-transform duration-700 group-hover:scale-50"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23${project.accentColor.slice(
                        1
                      )}' width='400' height='300'/%3E%3Ctext fill='white' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='24' font-weight='bold'%3E${
                        project.title
                      }%3C/text%3E%3C/svg%3E`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

                  {/* Category Badge */}
                  <div
                    className="absolute top-4 right-4 px-4 py-2 rounded-xl font-semibold text-sm backdrop-blur-xl"
                    style={{
                      backgroundColor: `${project.accentColor}40`,
                      border: `1px solid ${project.accentColor}`,
                    }}
                  >
                    {project.subtitle}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-3">{project.title}</h3>
                  <p
                    className={`${
                      isDark ? "text-gray-400" : "text-gray-600"
                    } mb-6 leading-relaxed`}
                  >
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg text-xs font-medium"
                        style={{
                          backgroundColor: `${project.accentColor}20`,
                          color: project.accentColor,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all group/btn"
                    style={{ backgroundColor: project.accentColor }}
                  >
                    View Project
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </a>
                </div>

                {/* Hover Glow Effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${project.accentColor}20, transparent 70%)`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-8">
            Let's Build Something
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Amazing Together
            </span>
          </h2>
          <p
            className={`text-xl ${
              isDark ? "text-gray-400" : "text-gray-600"
            } mb-12 max-w-2xl mx-auto`}
          >
            Have a project in mind? I'm always open to discussing new
            opportunities and creative ideas.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-6 ${
                  isDark ? "bg-white/5" : "bg-white/80"
                } backdrop-blur-xl border ${
                  isDark ? "border-white/10" : "border-gray-200"
                } rounded-2xl ${
                  isDark ? "hover:bg-white/10" : "hover:bg-white"
                } transition-all hover:scale-110 hover:-rotate-6`}
              >
                {React.cloneElement(social.icon, { className: "w-8 h-8" })}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`py-8 px-6 border-t ${
          isDark ? "border-white/10" : "border-gray-200"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto text-center ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}
        >
          <p>© 2025 Adarsh K P. Crafted with 💜 and code.</p>
        </div>
      </footer>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(-10deg); }
        }
        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
          animation-delay: 1s;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        ::-webkit-scrollbar {
          width: 10px;
        }
        
        ::-webkit-scrollbar-track {
          background: #0f0f23;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #a855f7, #ec4899);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}

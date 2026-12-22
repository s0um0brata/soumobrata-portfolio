import { motion } from "motion/react";

import {
  FaExternalLinkAlt,
  FaGithub,
  FaLaptopCode,
  FaCode,
} from "react-icons/fa";

import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import "./Projects.css";

const projects = [
  {
    id: 1,
    title: "RUDD Private Limited",
    category: "Company Website",
    description:
      "A modern and responsive company website designed to showcase software development services, company information and professional digital solutions.",
    images: ["/images/projects/rudd-website.png"],
    technologies: ["Next.js", "JavaScript", "Motion", "Syncfusion", "CSS"],
    liveUrl: "https://rudd-website.netlify.app",
    githubUrlFront: "https://github.com/s0um0brata/rudd-website",
    githubUrlBack: "",
    type: "Personal Project",
  },
  {
    id: 2,
    title: "AI Interview Generator",
    category: "AI-Powered Application",
    description:
      "An AI-powered interview preparation platform that generates interview questions and helps users prepare for technical interviews using Google's Gemini AI. A full-stack application built by me.",
    images: [
      "/images/projects/interview-generator-1.png",
      "/images/projects/interview-generator-2.png",
    ],
    technologies: ["React.js", "Node.js", "Google Gemini", "Zod", "Puppeteer"],
    liveUrl: "https://interview-generator-frontend-smoky.vercel.app/",
    githubUrlFront:
      "https://github.com/s0um0brata/Interview-generator-Frontend",
    githubUrlBack: "https://github.com/s0um0brata/Interview-generator-Backend",
    type: "Personal Project",
  },
  {
    id: 3,
    title: "KaanchScan",
    category: "Blockchain Explorer",
    description:
      "A blockchain explorer that provides access to blockchain information, including blocks, transactions, wallet addresses, search functionality and data visualization.",
    images: ["/images/projects/kaanchscan.png"],
    technologies: [
      "React.js",
      "JavaScript",
      "REST APIs",
      "Blockchain RPC",
      "CSS",
      "WebSocket",
    ],
    liveUrl: "https://www.kaanchscan.com",
    githubUrlFront: "",
    githubUrlBack: "",
    type: "Professional Project",
  },
  {
    id: 4,
    title: "Kaanch Web Application",
    category: "Web3 Application",
    description:
      "A blockchain-based web application featuring wallet connectivity, transaction interfaces, token management and interactive dashboards.",
    images: ["/images/projects/kaanch-app.png"],
    technologies: [
      "React.js",
      "JavaScript",
      "Web3.js",
      "Ethers.js",
      "WalletConnect",
      "WebSocket",
      "CSS",
    ],
    liveUrl: "https://app.kaanch.com",
    githubUrlFront: "",
    githubUrlBack: "",
    type: "Professional Project",
  },
  {
    id: 5,
    title: "GamersHub – PC Game Store",
    category: "Full Stack Application",
    description:
      "A full-stack PC game store featuring comprehensive game listings, detailed game information, secure user authentication, profile management and cloud-based image uploads. Implemented JWT-based access and refresh token authentication, Google OAuth integration for seamless Google Sign-In, and RESTful APIs with MongoDB and Cloudinary for data management and media storage.",
    images: ["/images/projects/gamershub.png"],
    technologies: [
      "React.js",
      "Vite",
      "Redux Toolkit",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "Axios",
      "Cloudinary",
      "JWT",
      "ChatGPT",
      "Google Gemini",
      "Google OAuth",
    ],
    liveUrl: "https://gamershub-frontend-sandy.vercel.app",
    githubUrlFront: "https://github.com/s0um0brata/gamershub-frontend",
    githubUrlBack: "https://github.com/s0um0brata/gamershub-backend",
    type: "Personal Project",
  },
  {
    id: 6,
    title: "USDC Analytics Platform",
    category: "Blockchain Analytics & Backend",
    description:
      "A blockchain analytics platform built with Python and FastAPI to retrieve and analyze USDC token information, latest Ethereum blocks, and token transfer records. Integrated Web3.py with Ethereum Mainnet and MongoDB Atlas using asynchronous database operations for efficient data storage and retrieval. Also integrated the Groq API to build an AI-powered assistant for the USDC platform, enabling users to interact with blockchain data through natural-language queries.",
    images: ["/images/projects/usdc-analytics.png"],
    technologies: [
      "Python",
      "FastAPI",
      "Web3.py",
      "Ethereum",
      "USDC",
      "MongoDB Atlas",
      "AsyncMongoClient",
      "REST APIs",
      "JSON",
      "Groq API",
      "AI Assistant",
    ],
    liveUrl: "https://usdc-frontend-alpha.vercel.app",
    githubUrlFront: "https://github.com/s0um0brata/usdc-frontend",
    githubUrlBack: "https://github.com/s0um0brata/usdc-backend",
    type: "Personal Project",
  },

  {
    id: 7,
    title: "Career AI – AI Career Management Platform",
    category: "AI-Powered Full Stack Application",
    description:
      "An AI-powered career management platform designed to help users improve their job applications and career prospects. Features include resume PDF upload and extraction, AI-powered resume analysis, job description matching with compatibility scores, personalized skill-gap analysis, cover letter generation and an AI career assistant. Built with Next.js, Node.js, Express.js and MongoDB, with Groq API integration powering its AI capabilities.",
    images: ["/images/projects/career-ai.png"],
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Groq API",
      "AI Assistant",
      "PDF Processing",
    ],
    liveUrl: "https://career-ai-frontend-orcin.vercel.app",
    githubUrlFront: "https://github.com/s0um0brata/career-ai-frontend",
    githubUrlBack: "https://github.com/s0um0brata/career-ai-backend",
    type: "Personal Project",
  },
];

const projectGroups = [
  { type: "Professional Project", title: "Professional Projects" },
  { type: "Personal Project", title: "Personal Projects" },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        {/* SECTION HEADING */}

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="projects-eyebrow">MY RECENT WORK</span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            A selection of projects that demonstrate my experience, technical
            skills and passion for building digital products.
          </p>
        </motion.div>

        {/* PROJECT CARDS */}

        {projectGroups.map((group) => (
          <div className="projects-group" key={group.type}>
            <h3 className="projects-subheading">{group.title}</h3>

            <div className="projects-grid">
              {projects
                .filter((project) => project.type === group.type)
                .map((project, index) => (
                  <motion.article
                    className="project-card"
                    key={project.id}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: (index % 2) * 0.12,
                    }}
                  >
                    {/* PROJECT IMAGES */}

                    <div
                      className={`project-image-wrapper ${
                        project.images.length > 1
                          ? "multiple-project-images"
                          : ""
                      }`}
                    >
                      {project.images.map((image, imageIndex) => (
                        <img
                          key={image}
                          src={image}
                          alt={`${project.title} screenshot ${imageIndex + 1}`}
                          className="project-image"
                          loading="lazy"
                        />
                      ))}

                      <span className="project-type">{project.type}</span>
                    </div>

                    {/* PROJECT CONTENT */}

                    <div className="project-content">
                      <span className="project-category">
                        <FaLaptopCode />
                        {project.category}
                      </span>

                      <h3>{project.title}</h3>

                      <p className="project-description">
                        {project.description}
                      </p>

                      {/* TECHNOLOGIES */}

                      <div className="project-technologies">
                        {project.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>

                      {/* PROJECT LINKS */}

                      <div className="project-links">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-live-link"
                          >
                            Live Preview
                            <FaExternalLinkAlt />
                          </a>
                        )}

                        {project.githubUrlFront && (
                          <a
                            href={project.githubUrlFront}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-github-link"
                          >
                            <FaGithub />
                            Frontend Source Code
                          </a>
                        )}
                        {project.githubUrlBack && (
                          <a
                            href={project.githubUrlBack}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-github-link"
                          >
                            <FaGithub />
                            Backend Source Code
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
            </div>
          </div>
        ))}

        {/* BOTTOM CTA */}

        <motion.div
          className="projects-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <FaCode />

          <p>Interested in working together on something great?</p>

          <a href="#contact">
            Let's Talk
            <FaArrowUpRightFromSquare />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;

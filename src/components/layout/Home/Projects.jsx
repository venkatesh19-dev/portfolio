
import React from "react";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    category: "Travel Website",
    title: "Ace Travels",
    description:
      "Designed and developed a modern travel agency website with responsive layouts, seamless navigation, corporate booking inquiries and an engaging user experience.",

    technologies: [
      "React",
      "Tailwind CSS",
      "React Router",
      "Netlify"
    ],

    image: "/projects/AceTravels_Project.webp",

    live: "https://acetravels.in",
  },

  {
    category: "Business Website",
    title: "Paramount Import Export",
    description:
      "Developed a responsive business website for an industrial manufacturer, featuring product pages, CMS integration, SEO optimization and improved digital visibility.",

    technologies: [
      "Wix",
      "SEO",
      "CMS"
    ],

    image: "/projects/PIEC_Project.webp",

    live: "https://www.earthpits.com/",
  },

  {
    category: "Shopify Store",
    title: "Tangyzone",
    description:
      "Designed an e-commerce storefront with a refined shopping experience, optimized product collections, responsive layouts and a consistent visual identity.",

    technologies: [
      "Shopify",
      "Liquid",
      "Responsive Design"
    ],

    image: "/projects/Tangyzone_Project.webp",

    live: "#",
  },

  {
    category: "AI-Powered Web Application",
    title: "Cognify AI",
    description:
      "An AI-powered knowledge and support platform built using Retrieval-Augmented Generation (RAG). Features semantic search, contextual AI responses, conversation history and JWT-based authentication.",

    technologies: [
      "Java",
      "Spring Boot",
      "Spring AI",
      "React",
      "PostgreSQL"
    ],

    image: "/projects/Cognify.png",

    live: "https://github.com/venkatesh-afk/Cognify-AI",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-primary py-16">

      <div className="max-w-[95%] mx-auto px-6">

        <p className="uppercase tracking-[8px] text-gray-400 text-sm">
          Selected Work
        </p>

        <h2 className="text-white text-5xl md:text-7xl font-black mt-5 mb-20">
          Featured Projects
        </h2>

        <div className="space-y-12">

          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;

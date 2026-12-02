
import React from "react";

import {
  FaReact,
  FaExternalLinkAlt,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiNetlify,
  SiWix,
  SiShopify,
} from "react-icons/si";

const iconMap = {
  React: <FaReact />,
  "Tailwind CSS": <SiTailwindcss />,
  Tailwind: <SiTailwindcss />,
  Netlify: <SiNetlify />,
  Wix: <SiWix />,
  Shopify: <SiShopify />,
};

const ProjectCard = ({ project }) => {
  const hasLiveLink = project.live && project.live !== "#";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] overflow-hidden rounded-[38px] bg-white">

      {/* LEFT */}
      <div className="bg-[#F5F5F2] text-black p-5 sm:p-8 md:p-14 flex flex-col justify-between min-w-0">

        <div className="min-w-0">

          <span className="inline-block border border-black rounded-full px-4 sm:px-5 py-2 text-sm font-medium mb-8">
            {project.category}
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black leading-none break-words">
            {project.title}
          </h2>

          <p className="text-gray-700 text-base sm:text-lg leading-8 mt-8">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 mt-8 sm:mt-10">

            {project.technologies.map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm sm:text-base"
              >
                {iconMap[tech]}
                {tech}
              </div>
            ))}

          </div>

        </div>

        {hasLiveLink && (
          <div className="mt-10 sm:mt-12">

            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-black text-white px-7 py-3 rounded-full hover:scale-105 duration-300"
            >
              {project.title === "Cognify AI" ? "View GitHub" : "Visit Website"}
              <FaExternalLinkAlt size={14} />
            </a>

          </div>
        )}

      </div>

      {/* RIGHT */}
      <div className="bg-secondary rounded-[38px] p-4 sm:p-6 md:p-12 flex items-center justify-center relative min-w-0">

        <div className="absolute w-96 h-96 rounded-full bg-white/5 blur-3xl" />

        <div className="relative w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl hover:scale-97 duration-700 group">

          <div className="bg-[#2A2A2A] h-10 flex items-center gap-2 px-5">

            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />

          </div>

          <a
            href={hasLiveLink ? project.live : undefined}
            target={hasLiveLink ? "_blank" : undefined}
            rel={hasLiveLink ? "noreferrer" : undefined}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto"
            />
          </a>

        </div>

      </div>

    </div>
  );
};

export default ProjectCard;

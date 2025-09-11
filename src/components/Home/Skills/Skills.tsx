"use client";
import React from "react";
import {
  SiJavascript,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import Tilt from "react-parallax-tilt";

const skills = [
  {
    id: 1,
    name: "Javascript",
    icon: <SiJavascript />,
    percentage: 90,
  },
  {
    id: 2,
    name: "Typescript",
    icon: <SiTypescript />,
    percentage: 70,
  },
  {
    id: 3,
    name: "React",
    icon: <SiReact />,
    percentage: 90,
  },
  {
    id: 4,
    name: "Nextjs",
    icon: <SiNextdotjs />,
    percentage: 70,
  },
  {
    id: 5,
    name: "Tailwind Css",
    icon: <SiTailwindcss />,
    percentage: 70,
  },
  {
    id: 6,
    name: "Nest js",
    icon: <SiNestjs />,
    percentage: 70,
  },
  {
    id: 7,
    name: "Node js",
    icon: <SiNodedotjs />,
    percentage: 70,
  },
];

const Skills = () => {
  return (
    <div className="text-white pt-16 pb-16">
      <h1 className="text-center text-2xl md:text-4xl xl:text-5xl font-bold text-white">
        My <span className="text-cyan-300">Skills</span>
      </h1>
      <div className="flex flex-wrap justify-center gap-6 mt-16">
        {skills.map((skill, i) => (
          <Tilt key={skill.id} scale={1.5} transitionSpeed={400}>
            <div
              data-aos="fade-right"
              data-aos-anchor-placement="top-center"
              data-aos-delay={i * 100}
              className="bg-[#14134145] text-center w-40 h-48 rounded-3xl flex flex-col items-center justify-center shadow-lg transition hover:scale-105"
            >
              <div className="text-5xl mb-4 text-gray-300">{skill.icon}</div>
              <p className="text-2xl font-semibold">{skill.percentage}%</p>
              <p className="text-purple-400 mt-1">{skill.name}</p>
            </div>
          </Tilt>
        ))}
      </div>
    </div>
  );
};

export default Skills;

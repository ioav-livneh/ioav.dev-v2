import React from "react";
import ProjectCard from "../ProjectCard/ProjectCard";
import "./FeaturedProjects.css";

const projects = [
  {
    title: "Liv Ceramic",
    image: "/images/projects/liv-ceramic.jpg",
    description:
      "The online shop and booking site for my family’s ceramics studio, where people buy pieces and book workshops and private events.",
    stack: ["Next.js", "Supabase", "Stripe", "Resend"],
    site: "https://livceramic.com",
    repo: "https://github.com/ioav-livneh/liv-ceramic",
  },
  {
    title: "Syntopicon",
    image: "/images/projects/syntopicon.jpg",
    description:
      "A digital commonplace book inspired by Mortimer Adler: passages from the books I read, indexed by idea rather than by title, so I can read across them.",
    stack: ["Next.js", "MongoDB", "Framer Motion"],
    site: "https://www.cards.ioav.dev",
    repo: "https://github.com/ioav-livneh/ioav-cards",
  },
  {
    title: "1010!",
    image: "/images/projects/1010.jpg",
    description:
      "A web version of the block-placing mobile game. I built the first version in one week at Ironhack in Amsterdam in 2019, and have kept improving it since.",
    stack: ["JavaScript", "jQuery", "HTML", "CSS"],
    site: "https://www.1010.ioav.dev",
    repo: "https://github.com/ioav-livneh/1010-game",
  },
];

const FeaturedProjects = () => (
  <section id="work" className="FeaturedProjects section">
    <div className="section-heading">
      <h2 className="section-title">What I’ve been working on</h2>
    </div>

    {projects
      .filter((project) => !project.draft)
      .map(({ draft, ...project }) => (
        <ProjectCard key={project.title} {...project} />
      ))}
  </section>
);

export default FeaturedProjects;

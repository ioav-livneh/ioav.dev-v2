import React from "react";
import "./PrinciplesList.css";

// The book titles are plain text for now; wrap one in <a href="…"> once it has
// a real link (an empty "#" link fails the production build on Vercel)
const PrinciplesList = () => (
  <section id="ideas" className="PrinciplesList section">
    <div className="section-heading">
      <h2 className="section-title">Ideas I live by</h2>
    </div>
    <ol className="PrinciplesList-items">
      <li>
        <h3>Be a centaur.</h3>
        <p className="PrinciplesList-body">
          In chess, "centaurs" are human-computer combo teams where the computer
          handles tactics while the human handles strategy. That's how I work
          with AI. It writes most of my code and critiques my drafts, but I
          decide what to build, which advice to take, and what I believe.
        </p>
        <p className="PrinciplesList-source">
          Inspired by Ethan Mollick's{" "}
          <em>Co-Intelligence</em>
          .
        </p>
      </li>
      <li>
        <h3>Go wide.</h3>
        <p className="PrinciplesList-body">
          I used to think having many interests was a problem. Now I think it's
          a strength. I've been an engineer, a solutions architect and a
          teacher, and my blog mixes ideas from media theorists, spiritual
          teachers and sci-fi writers. As AI gets good at narrow work, those who
          connect different worlds have an edge.
        </p>
        <p className="PrinciplesList-source">
          Inspired by David Epstein's{" "}
          <em>Range</em>
          .
        </p>
      </li>
      <li>
        <h3>Seek real feedback.</h3>
        <p className="PrinciplesList-body">
          The people around me often see my flaws more clearly than I do, but
          rarely say so because it’s uncomfortable. Anonymity removes that
          discomfort, so if you have something honest to tell me,{" "}
          <a href="https://www.admonymous.co/ioav-livneh">
            leave me anonymous feedback
          </a>
          .
        </p>
        <p className="PrinciplesList-source">
          Inspired by Cate Hall’s{" "}
          <em>You Can Just Do Things</em>
          .
        </p>
      </li>
    </ol>
  </section>
);

export default PrinciplesList;

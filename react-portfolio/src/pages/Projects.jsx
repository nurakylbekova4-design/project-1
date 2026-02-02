

import ProjectCard from "../components/Projectcard";

export default function Projects() {
  const projects = [
    { title: "Portfolio", tech: "React + CSS" },
    { title: "Salon site", tech: "React" },
    { title: "ToDo App", tech: "React" },
  ];

  return (
    <section className="page">
      <h2>Долбоорлор</h2>
      <div className="grid">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
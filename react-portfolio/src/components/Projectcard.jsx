export default function ProjectCard({ title, tech }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{tech}</p>
    </div>
  );
}

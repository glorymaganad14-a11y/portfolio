import tictactoeImg from '../assets/images/tictactoe.png';
import projectImg from '../assets/images/project.png';
import anotherProjectImg from '../assets/images/another-project.png';

function ProjectCard({ title, description, tags, link, github, image }) {
  return (
    <div className="bg-black rounded-xl overflow-hidden border border-pink-800/50 hover:border-pink-500 transition-colors">
      <div className="h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-white/80">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-1 bg-pink-900/30 text-pink-300 rounded">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-4 pt-2">
          <a href={link} target="_blank" rel="noopener noreferrer" className="text-pink-400 hover:underline font-medium">Live Demo</a>
          <a href={github} target="_blank" rel="noopener noreferrer" className="text-white hover:underline font-medium">Source Code</a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const projects = [
    {
      title: "Tic Tac Toe Game",
      description: "Classic interactive Tic Tac Toe game built with HTML, CSS, and JavaScript.",
      tags: ["HTML", "CSS", "JavaScript"],
      link: "#",
      github: "#",
      image: tictactoeImg
    },
    {
      title: "E-Commerce Landing Page",
      description: "Clean, responsive product showcase landing page for an online store.",
      tags: ["HTML", "CSS", "Bootstrap"],
      link: "#",
      github: "#",
      image: projectImg
    },
    {
      title: "ID Card Design",
      description: "Custom ID card layout created with HTML and CSS styling.",
      tags: ["HTML", "CSS", "Tailwind CSS"],
      link: "#",
      github: "#",
      image: anotherProjectImg
    }
  ];

  return (
    <section id="projects" className="py-16 px-4 bg-black">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">My Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => <ProjectCard key={project.title} {...project} />)}
        </div>
      </div>
    </section>
  );
}
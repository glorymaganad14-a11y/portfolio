function SkillCard({ name, percentage, icon }) {
  return (
    <div className="bg-black p-5 rounded-xl border border-pink-800/50 hover:border-pink-500 transition-colors">
      {/* Skill Icon (no extra files needed) */}
      <div className="w-14 h-14 rounded-lg bg-pink-900/30 flex items-center justify-center mb-4 text-2xl">
        {icon}
      </div>

      <div className="flex justify-between items-center mb-3">
        <span className="text-white font-medium text-lg">{name}</span>
        <span className="text-pink-400 font-bold">{percentage}%</span>
      </div>
      <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
        <div 
          className="h-full bg-pink-500 rounded-full transition-all duration-700"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

export default function Skills() {
  const skills = [
    { name: "HTML5", percentage: 90, icon: "📄" },
    { name: "CSS3", percentage: 85, icon: "🎨" },
    { name: "JavaScript", percentage: 75, icon: "⚡" },
    { name: "Bootstrap", percentage: 80, icon: "🅱️" },
    { name: "Tailwind CSS", percentage: 85, icon: "💨" },
    { name: "Vue.js", percentage: 70, icon: "💚" },
    { name: "React", percentage: 70, icon: "⚛️" },
    { name: "Responsive Design", percentage: 80, icon: "📱" },
    { name: "Git & GitHub", percentage: 65, icon: "🔄" }
  ];

  return (
    <section id="skills" className="py-16 px-4 bg-black">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">My Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill) => (
            <SkillCard key={skill.name} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
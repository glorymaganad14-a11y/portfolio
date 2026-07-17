function TimelineItem({ title, org, period, desc }) {
  return (
    <div className="relative pl-8 'last:pb-0' border-l-2 border-pink-700/50 last:pb-0">
      <div className="absolute left-1.5 top-0 w-3 h-3 rounded-full bg-pink-500"></div>
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <div className="text-sm text-pink-400 font-medium">{org}</div>
        <div className="text-sm text-white/70">{period}</div>
        <p className="text-white/80">{desc}</p>
      </div>
    </div>
  );
}

export default function Experience() {
  const history = [
    {
      title: "Web Development Student",
      org: "East Watch Services, LLC Philippines",
      period: "4 Months",
      desc: "Completed a computer programming and web development training course here, learning HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, Vue.js, and React through hands-on lessons and projects."
    },
    {
      title: "Senior High School Graduate",
      org: "Local Senior High School",
      period: "Graduated",
      desc: "Completed senior high school under the **General Academic Strand (GAS)**."
    }
  ];

  return (
    <section id="experience" className="py-16 px-4 bg-black">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">Education & Training</h2>
        <div className="mt-8">
          {history.map((item, i) => <TimelineItem key={i} {...item} />)}
        </div>
      </div>
    </section>
  );
}
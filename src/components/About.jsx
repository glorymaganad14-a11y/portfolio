import aboutPhoto from '../assets/images/me.png';

export default function About() {
  return (
    <section id="about" className="py-16 px-4 bg-black">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold mb-8 text-center text-white">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Your Profile Photo */}
          <div className="aspect-square rounded-2xl overflow-hidden border-2 border-pink-700/50">
            <img 
              src={aboutPhoto} 
              alt="Glory Jean C. Maganad"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="space-y-4 text-white/90">
            <p className="leading-relaxed">
              I'm <strong className="text-pink-400">Glory Jean C. Maganad</strong>, 21 years old, from Tagum City, Davao del Norte. I have a strong passion for web development and love creating websites that look beautiful and work smoothly for everyone.
            </p>
            <p className="leading-relaxed">
              I enjoy learning how to build things from scratch, turning simple ideas into working web pages and applications. I focus on writing clean, easy-to-read code and practicing my skills every day.
            </p>
            <p className="leading-relaxed">
              I'm excited to grow as a developer, explore new tools, and create projects that help me learn and improve more.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
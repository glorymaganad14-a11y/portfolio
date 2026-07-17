export default function Hero() {
  return (
    <section id="top" className="min-h-[90vh] flex items-center py-16 px-4 bg-black">
      <div className="container mx-auto max-w-5xl">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
            Hi, I'm <span className="text-pink-500">Glory Jean C. Maganad</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl">
            A 21-year-old aspiring Web Developer building beautiful and functional websites.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#projects"
              className="px-8 py-3 bg-pink-600 text-white rounded-lg font-medium hover:bg-pink-700 transition-colors"
            >
              View My Work
            </a>
            <a 
              href="#contact"
              className="px-8 py-3 border-2 border-pink-500 text-pink-400 rounded-lg font-medium hover:bg-pink-900/30 transition-colors"
            >
              Connect With Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
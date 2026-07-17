export default function Footer() {
  return (
    <footer className="py-8 px-4 bg-black border-t border-pink-900/30 text-center text-sm">
      <div className="container mx-auto">
        <p className="text-white">© {new Date().getFullYear()} <span className="text-pink-400 font-medium">Glory Jean C. Maganad</span>. All rights reserved.</p>
        <p className="mt-2 text-white/60">Built with HTML, CSS, JavaScript, React & Tailwind CSS</p>
      </div>
    </footer>
  );
}
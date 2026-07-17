import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 shadow-md shadow-white/50 ${
      isScrolled ? 'bg-black/95 backdrop-blur-sm shadow-md border-b border-pink-900/30' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#top" className="text-xl font-bold text-pink-500" aria-label="Home">
          Glory Jean
        </a>

        <ul className="hidden md:flex gap-8">
          {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`}
                className="text-white hover:text-pink-400 transition-colors font-medium"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button 
          className="md:hidden p-2 rounded-md hover:bg-pink-900/30 text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-black shadow-lg border-b border-pink-900/30 md:hidden">
            <ul className="flex flex-col py-4 px-4 gap-4">
              {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2 text-white hover:text-pink-400 transition-colors font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
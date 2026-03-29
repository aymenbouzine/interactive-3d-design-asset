import { Link, useLocation } from 'react-router';
import { Search, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  
  // Routes that should NOT show the standard navbar (e.g., Signup)
  if (location.pathname === '/signup') return null;

  const links = [
    { name: 'COURSES', path: '/courses' },
    { name: 'AUTOMATION', path: '/automation' },
    { name: 'TEMPLATES', path: '/templates' },
    { name: 'EBOOKS', path: '/ebooks' },
    { name: 'TOOLS', path: '/tools' },
    { name: 'HIRE', path: '/hire' },
    { name: 'JOBS', path: '/jobs' },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="text-sm font-bold tracking-[0.2em] text-black">
          D I G I T H U B
        </Link>

        <div className="hidden items-center space-x-8 text-xs font-medium tracking-wide text-gray-500 lg:flex">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`transition-colors hover:text-black ${isActive ? 'text-black font-bold' : ''}`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center space-x-6">
          <Search className="h-5 w-5 cursor-pointer text-gray-600 transition-colors hover:text-black" />
          <ShoppingBag className="h-5 w-5 cursor-pointer text-gray-600 transition-colors hover:text-black" />
          <Link to="/signup" className="rounded-full bg-black px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-all hover:bg-gray-800">
            SIGN UP
          </Link>
        </div>
      </div>
    </nav>
  );
}

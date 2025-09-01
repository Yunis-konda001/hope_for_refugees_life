import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

// Import components
import Home from './components/Home';
import WhoWeAre from './components/WhoWeAre';
import Programs from './components/Programs';
import SowingResilience from './components/SowingResilience';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'who-we-are', label: 'Who We Are' },
  { id: 'programs', label: 'Programs' },
  // { id: 'sowing-resilience', label: 'Sowing Resilience' },
  { id: 'team', label: 'Team' },
  // { id: 'testimonials', label: 'Testimonials' },
  { id: 'partners', label: 'Partners' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative">
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <img src="/images/KK.png" alt="Hope for Refugees Logo" className="h-20 md:h-40 w-auto mr-2" />
              <h1 className="text-lg font-bold text-primary">Hope for Refugees</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.id}
                  spy={true}
                  smooth={true}
                  offset={-64}
                  duration={500}
                  className="text-gray-600 hover:text-primary cursor-pointer"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-primary focus:outline-none"
              >
                {isMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id}
                    spy={true}
                    smooth={true}
                    offset={-64}
                    duration={500}
                    className="block px-3 py-2 text-gray-600 hover:text-primary cursor-pointer"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Home className="section-brush-top section-brush-bottom" />
        <WhoWeAre className="section-brush-top section-brush-bottom" />
        <Programs className="section-brush-bottom" />
        <SowingResilience className="section-brush-bottom" />
        <Team className="section-brush-top section-brush-bottom" />
        <Testimonials className="section-brush-top section-brush-bottom" />
        <Partners className="section-brush-bottom" />
        <Contact className="section-brush-top section-brush-bottom" />
        <Footer />
      </main>
    </div>
  );
}

export default App;
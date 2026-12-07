import { NavLink } from 'react-router-dom';
import { Github, ArrowUpRight } from 'lucide-react';

const Navbar = () => {

  return (

    <header>

      {/* Brand */}

      <NavLink to="/" className="brand">

        <span>DN.</span>

        <small>DENNIS NJOROGE</small>

      </NavLink>


      {/* Navigation */}

      <nav>

        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>

        <NavLink to="/skills">
          Skills
        </NavLink>

        <NavLink to="/projects">
          Projects
        </NavLink>

        <NavLink to="/software">
          Software
        </NavLink>

        <NavLink to="/infrastructure">
          Infrastructure
        </NavLink>

        <NavLink to="/blog">
          Blog
        </NavLink>

        <NavLink to="/contact">
          Contact
        </NavLink>

      </nav>


      {/* External links */}

      <div className="nav-actions">

        <a
          href="https://github.com/Andydennyz"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >

          <Github size={17} />

        </a>


        <NavLink to="/contact" className="nav-cta">

          Let's Talk

          <ArrowUpRight size={15} />

        </NavLink>

      </div>

    </header>

  );

};

export default Navbar;
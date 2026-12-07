import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

//Layout component that wraps around the main content of the application.
import MainLayout from './components/layout/MainLayout';

//Main pages.
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';

//Projects.
import Projects from './pages/Projects';
import Software from './pages/Software';
import Infrastructure from './pages/Infrastructure';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

//Dynamic pages.
import SoftwareDetails from './pages/software-details/SoftwareDetails';
import ProjectDetails from './pages/project-details/ProjectDetails';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<MainLayout />}>
          {/* Main pages */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="skills" element={<Skills />} />

          {/* Projects */}
          <Route path="projects" element={<Projects />} />
          <Route path="project/:slug" element={<ProjectDetails />} />

          {/* Software */}
          <Route path="software" element={<Software />} />
          <Route path="software/:slug" element={<SoftwareDetails />} />

          {/* Other pages */}
          <Route path="infrastructure" element={<Infrastructure />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />

          {/* 404 fallback */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
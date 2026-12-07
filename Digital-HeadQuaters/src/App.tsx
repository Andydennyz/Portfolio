import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import MainLayout from './components/layout/MainLayout';

import './App.css';


// Temporary page components

const Home = () => <h1>Home Page</h1>;

const About = () => <h1>About Page</h1>;

const Skills = () => <h1>Skills Page</h1>;

const Projects = () => <h1>Projects Page</h1>;

const Software = () => <h1>Software Library</h1>;

const Infrastructure = () => <h1>Infrastructure</h1>;

const Blog = () => <h1>Blog</h1>;

const Contact = () => <h1>Contact Page</h1>;

const NotFound = () => <h1>404 - Page Not Found</h1>;


function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Shared application layout */}

        <Route path="/" element={<MainLayout />}>

          <Route index element={<Home />} />

          <Route path="about" element={<About />} />

          <Route path="skills" element={<Skills />} />

          <Route path="projects" element={<Projects />} />

          <Route path="software" element={<Software />} />

          <Route path="infrastructure" element={<Infrastructure />} />

          <Route path="blog" element={<Blog />} />

          <Route path="contact" element={<Contact />} />

        </Route>


        {/* 404 */}

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
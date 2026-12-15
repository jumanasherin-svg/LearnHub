import About from './pages/About';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Courses from './components/Courses';
import CourseDetails from './pages/CourseDetails';
import ExploreCourses from './pages/ExploreCourses';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import MyCourses from './pages/MyCourses';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Courses />
            </>
          }
        />
           <Route
  path="/courses"
  element={<ExploreCourses />}
/>

        <Route
          path="/courses/:id"
          element={<CourseDetails />}
        />
        <Route path="/about" element={<About />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />

     
      </Routes>
    </>
  );
}

export default App;

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import Characters from './components/Characters';
import About from './components/About';
import Home from './components/Home';

function App() {



  return (
    <>
      <BrowserRouter>
        <nav>
          <NavLink to={"/"} className={"navlink"}>
            Home
          </NavLink>
          <NavLink to={"/characters"} className={"navlink"}>
            Characters
          </NavLink>
          <NavLink to={"/about"} className={"navlink"}>
            About
          </NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/characters" element={<Characters />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App

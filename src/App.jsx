import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import PageWrapper from "./components/PageWrapper";

// Data proyek
import project1Img from "./assets/project1.png";
import project2Img from "./assets/project2.png";
import project3Img from "./assets/project3.png";

const projectData = [
  {
    title: "Website Portfolio",
    description: "Portofolio pribadi dengan React.js dan CSS modern.",
    image: project1Img,
    link: "https://github.com/faiscahyo/portfolio",
  },
  {
    title: "ToDo App",
    description: "Aplikasi ToDo sederhana dengan React, CRUD penuh.",
    image: project2Img,
    link: "https://github.com/faiscahyo/todo-app",
  },
  {
    title: "E-Commerce UI",
    description: "Desain UI e-commerce modern & responsif.",
    image: project3Img,
    link: "https://github.com/faiscahyo/ecommerce-ui",
  },
];

const App = () => {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
          <Route
            path="/portfolio"
            element={<PageWrapper><Portfolio projects={projectData} /></PageWrapper>}
          />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
    </>
  );
};

export default App;
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import About from './components/About';
import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {
  const [mode, setmode] = useState('light');

  const removeBodyClasses = () => {
    document.body.classList.remove('bg-primary');
    document.body.classList.remove('bg-success');
    document.body.classList.remove('bg-warning');
    document.body.classList.remove('bg-danger');
    document.body.classList.remove('bg-light');
    document.body.classList.remove('bg-dark');
  }

  const toggleMode = (cls) => {
    removeBodyClasses();
    console.log(cls);
    document.body.classList.add('bg-'+cls);
    if (mode === 'light') {
      setmode('dark');
      document.body.style.backgroundColor = '#17234A';
    }
      else {
      setmode('light');
      document.body.style.backgroundColor = 'white';
    }
  }

  return (
    <>
      <Router>
        <Navbar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode} />

        <div className="container my-3">
        <Routes>
          <Route path='/' element ={<TextForm heading="Enter the text to analyse below" mode={mode}/>} />
          <Route path='/about' element ={<About />} />
        </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
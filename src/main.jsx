import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import App from './App.jsx';
import Home from './Home.jsx';
import Test from './Test.jsx';
import Statevar from './statevar.jsx';
import Navbar from './Navbar.jsx';
import UseEff from './UseEff.jsx';
import Fact from './Fact.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    {/* Global Navbar appears on every page */}
    <Navbar />
    <UseEff />
    <Fact />
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/home" element={<Home />} />
      <Route path="/test" element={<Test />} />
      <Route path="/statevar" element={<Statevar />} />
    </Routes>
  </BrowserRouter>
);
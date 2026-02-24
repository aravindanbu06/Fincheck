import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';

import Eligibility from './pages/Eligibility';
import EMI from './pages/EMI';
import Compare from './pages/Compare';
import CreditScore from './pages/CreditScore';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/eligibility" element={<Eligibility />} />
          <Route path="/emi" element={<EMI />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/credit-score" element={<CreditScore />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

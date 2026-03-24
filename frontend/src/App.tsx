import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import CandidateCreatePage from './pages/CandidateCreatePage';
import RecruiterDashboardPage from './pages/RecruiterDashboardPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RecruiterDashboardPage />} />
        <Route path="/candidates/new" element={<CandidateCreatePage />} />
        <Route path="/candidates/:candidateId" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

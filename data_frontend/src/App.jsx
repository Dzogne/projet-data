import { useState } from 'react'
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import Connexion from './pages/connexion'
import Inscription from './pages/inscription'
import Dashboard from './pages/dashboard'
import Layout from './components/layout'
import Demo from './pages/demo'
import Evaluation from './pages/evaluation'
import Results from './pages/resultats'
import History from './pages/historique'
import Settings from './pages/parametres'
import Reports from './pages/rapports'
import Deconnexion from './pages/deconnexion'

import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path='/evaluation' element={<Evaluation />} />
        <Route path='/resultats' element={<Results />} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/historique" element={<Layout><History /></Layout>} />
        <Route path="/parametres" element={<Layout><Settings /></Layout>} />
        <Route path="/rapports" element={<Layout><Reports /></Layout>} />
        <Route path="/deconnexion" element={<Deconnexion />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

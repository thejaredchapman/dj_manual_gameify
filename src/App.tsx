import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DynamicBackground } from './components/DynamicBackground';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Lesson } from './pages/Lesson';
import { Setup } from './pages/Setup';

function App() {
  return (
    <Router>
      <div className="app-container">
        <DynamicBackground />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lesson/:id" element={<Lesson />} />
            <Route path="/setup" element={<Setup />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

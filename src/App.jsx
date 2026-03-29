import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Quiz from './pages/Quiz';
import Results from './pages/Results';
import FirePlanner from './pages/FirePlanner';
import FireResults from './pages/FireResults';
import TaxWizard from './pages/TaxWizard';
import TaxResults from './pages/TaxResults';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
          <Route path="/fire" element={<FirePlanner />} />
          <Route path="/fire-results" element={<FireResults />} />
          <Route path="/tax-wizard" element={<TaxWizard />} />
          <Route path="/tax-results" element={<TaxResults />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

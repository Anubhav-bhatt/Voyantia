import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Topbar from './components/Topbar';
import Home from './pages/Home';
import TripDetail from './pages/TripDetail';
import DestinationDetail from './pages/DestinationDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Topbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trip/:tripId" element={<TripDetail />} />
          <Route path="/destination/:name" element={<DestinationDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Dev2 from './pages/Dev2';

function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Routes>
        <Route path="*" element={<Dev2 />} />
      </Routes>
    </Router>
  );
}

export default App;

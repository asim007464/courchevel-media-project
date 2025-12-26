import "./App.css";
import Home from "./pages/Home";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Servicespage from "./components/Terms";
import Privacy from "./components/Privacy";
import Service from "./components/Service";
import { useEffect } from "react";
function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

function App() {
  return (
    <>
      <Router basename="/">
        <ScrollToTop />
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/terms" element={<Servicespage />} />
          <Route exact path="/Service" element={<Service />} />
          <Route exact path="/Privacy" element={<Privacy />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;

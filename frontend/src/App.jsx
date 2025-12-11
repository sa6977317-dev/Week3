import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import AuthPage from "./Auth/Auth";
import Home from "./Home/home";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
};

export default App;

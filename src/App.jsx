import "./App.css";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import Users from "./pages/Users/Users";
import NotFound from "./pages/NotFound/NotFound";
import Layout from "./components/layout/Layout";
import Developers from "./pages/Developers/Developers";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/developers" element={<Developers />} />
          <Route path="*" element={<NotFound />} />
      </Route>
    
    </Routes>
  );
}

export default App;

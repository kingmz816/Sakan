import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import HomePage from "./pages/HomePage";
import ListingDetail from "./pages/ListingDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Footer from "./components/Footer";

function TopNav() {
  const { user, logout } = useAuth();
  return (
    <nav className="top-nav">
      {user ? (
        <>
          <Link to="/profile" className="top-nav-link">{user.name.split(" ")[0]}</Link>
          <button className="top-nav-link" onClick={logout}>Log out</button>
        </>
      ) : (
        <>
          <Link to="/login" className="top-nav-link">Log in</Link>
          <Link to="/signup" className="top-nav-link">Sign up</Link>
        </>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="top-bar">
          <div className="app-shell">
            <Link to="/" className="brand">sakan<span>.bh</span></Link>
            <TopNav />
          </div>
        </div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        <Footer />
      </AuthProvider>
    </BrowserRouter>
  );
}

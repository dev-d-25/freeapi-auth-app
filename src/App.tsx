import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { LoginForm } from "./components/LoginForm";
import { RegisterForm } from "./components/RegisterForm";
import { UserProfile } from "./components/UserProfile";
import "./App.css";

export function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app__main">
        <Routes>
          <Route
            path="/"
            element={
              <div style={{ textAlign: "center", marginTop: "4rem" }}>
                <h2>Welcome to FreeAPI Auth App</h2>
                <p>Please login or register to continue.</p>
                <div
                  style={{
                    marginTop: "1rem",
                    display: "flex",
                    gap: "1rem",
                    justifyContent: "center",
                  }}
                >
                  <a
                    href="/login"
                    style={{
                      fontSize: "1.1rem",
                      color: "#1a1a1a",
                      fontWeight: 600,
                    }}
                  >
                    Login
                  </a>
                  <span>or</span>
                  <a
                    href="/register"
                    style={{
                      fontSize: "1.1rem",
                      color: "#1a1a1a",
                      fontWeight: 600,
                    }}
                  >
                    Register
                  </a>
                </div>
              </div>
            }
          />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

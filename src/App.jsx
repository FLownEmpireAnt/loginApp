import Login from "./pages/login"
import Register from "./pages/register"
import Dashboard from "./pages/dashboard"
import { Routes, Route, Navigate, BrowserRouter, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"

function App() {
  let [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('isAuthenticated')== "true");
  let [userName, setUserName] = useState(localStorage.getItem('userName') || '');
  //console.log("usuario logueado: "+isAuthenticated)

  useEffect(()=>{
    localStorage.setItem('isAuthenticated', isAuthenticated);
    localStorage.setItem('userName', userName);
  },[isAuthenticated, userName]);



  let handleLogin = (userName)=> {
    setIsAuthenticated(true); //token de autorización
    setUserName(userName);
  };

  let handleLogout = ()=>{
    setIsAuthenticated(false); //token de autorización
    setUserName('');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
  };

  return (
    <>
      <Routes>
        <Route path="/login" element={ isAuthenticated ? <Navigate to="/Dashboard"/> : <Login onLogin={handleLogin} /> } />
        <Route path="/register" element={ isAuthenticated ? <Navigate to="/Dashboard"/> : <Register  /> } />
        <Route path="/dashboard" element={ isAuthenticated ? <Dashboard user={userName} onLogout={handleLogout} /> : <Navigate to="Login" /> } />
        <Route path="*" element={ <Login onLogin={handleLogin} /> } />
      </Routes>
    </>
  )
};

export default App

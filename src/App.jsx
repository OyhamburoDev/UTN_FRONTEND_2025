import React from "react";
import { Routes, Route } from "react-router";
import LoginScreen from "./screens/loginScreen/LoginScreen";
import RegisterScreen from "./screens/registerScreen/RegisterScreen";
import AuthMiddlewate from "./middlewares/AuthMiddleware";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginScreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/register" element={<RegisterScreen />} />
      <Route element={<AuthMiddlewate />}>
        <Route path="home" element={<h1>Home</h1>} />
      </Route>
    </Routes>
  );
}

export default App;

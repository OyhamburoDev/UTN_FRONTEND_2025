import React from "react";
import LOCALSTORAGE_KEYS from "../constants/localstorage.js";
import { Outlet } from "react-router";
import { Navigate } from "react-router";

const AuthMiddlewate = () => {
  const auth_token = localStorage.getItem(LOCALSTORAGE_KEYS.AUTH_TOKEN);

  if (auth_token) {
    return <Outlet />;
  } else {
    return <Navigate to={"/login"} />;
  }
};

export default AuthMiddlewate;

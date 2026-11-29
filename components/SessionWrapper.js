"use client";
import React from "react";
import { SessionProvider } from "next-auth/react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SessionWrapper = ({ children }) => {
  return (
    <SessionProvider>
      {children}
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </SessionProvider>
  );
};

export default SessionWrapper;

"use client";
import { createContext, useContext } from "react";

const LessonContext = createContext(null);

export const useLessonContext = () => {
  const context = useContext(LessonContext);

  if (!context) {
    throw new Error("useLessonContext must be used within LessonProvider");
  }
  return context;
};

export default LessonContext;

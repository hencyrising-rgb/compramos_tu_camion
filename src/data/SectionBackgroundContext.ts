import { createContext } from "react";

export const SectionBackgroundContext = createContext<
  "white" | "light" | "navy"
>("white");
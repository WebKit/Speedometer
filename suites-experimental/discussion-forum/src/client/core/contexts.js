import { createContext } from "@lit/context";

export const sessionContext = createContext(Symbol("session"));
export const localeContext = createContext(Symbol("locale"));
export const experimentsContext = createContext(Symbol("experiments"));
export const servicesContext = createContext(Symbol("services"));

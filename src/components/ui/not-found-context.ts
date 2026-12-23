import { createContext, type ReactNode } from "react";

/** The 404 page, for routes that only find out later that the address is wrong.
 *  Shared by context to stay out of their chunks. */
export const NotFoundPage = createContext<ReactNode>(null);

import type { User } from "firebase/auth";
import { createContext } from "react";

export const AuthSessionContext = createContext<User | null | undefined>(undefined);

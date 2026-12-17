import { createContext } from "react";

export type IAuthContext = {
  userId: string;
  setUserId: (userId: any) => void;
};

const AuthContext = createContext<IAuthContext>({
  userId: "",
  setUserId: () => {},
});

export default AuthContext;

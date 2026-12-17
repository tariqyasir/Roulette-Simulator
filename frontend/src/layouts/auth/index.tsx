import React, { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthContext";

const AuthMiddleware: React.FC<any> = ({ children }) => {
  const authContext = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (authContext.userId === "") {
      navigate(`/login?redirect=${location.pathname}`);
    }
  }, []);
  return <>{children}</>;
};

export default AuthMiddleware;

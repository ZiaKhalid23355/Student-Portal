import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import { authApi } from "../services/api";
import { demoAccounts } from "../services/demo";
import { dashboardFor } from "../services/roles";

// One-click demo sign-in. It still goes through the real login API, so the
// demo user gets a normal JWT and the server's role checks still apply.
function useDemoLogin() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loadingRole, setLoadingRole] = useState(null);
  const [error, setError] = useState("");

  const signInAsDemo = async (role) => {
    const account = demoAccounts[role];
    if (!account) return;

    setLoadingRole(role);
    setError("");

    try {
      const data = await authApi.login(account);
      localStorage.setItem("token", data.token);
      login(data.token);
      navigate(dashboardFor(data.user?.role), { replace: true });
    } catch (loginError) {
      setError(loginError.message || "Demo sign-in failed. Please try again.");
      setLoadingRole(null);
    }
  };

  return { signInAsDemo, loadingRole, error };
}

export default useDemoLogin;

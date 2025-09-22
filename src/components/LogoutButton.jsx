import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear login state if any
    localStorage.removeItem("token");
    sessionStorage.clear();

    // Redirect to Welcome page
    navigate("/");
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
    >
      Logout
    </button>
  );
}

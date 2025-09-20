import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav style={{  background: "#3498db", padding: "10px", color: "white",position: "sticky", top: 0, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Link to="/" style={{ color: "white", fontWeight: "bold", marginRight: "20px" }}>
        Vishal's Hospital
      </Link>
      {user ? (
        <>
          <span>Hello, {user.name}</span>
          <button
            onClick={handleLogout}
            style={{ marginLeft: "20px", background: "red", color: "white" }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ marginLeft: "20px", color: "white" }}>
            Login
          </Link>
          <Link to="/register" style={{ marginLeft: "20px", color: "white" }}>
            Register
          </Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;

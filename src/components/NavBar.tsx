import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../content/AuthContext";
import { useContext } from "react";


function NavBar() {
    // const Navbar: React.FC = () => {
    const { isAuthenticated, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const Handlelogout = () => {
    Handlelogout();
    navigate("/");
    }; 

  return (
    <nav>
      <NavLink
        to="/"
        style={({isActive}) => ({ color: isActive ? "blue" : "black" })}
      >
        Home
      </NavLink>

      <NavLink
        to="/blog"
        style={({isActive}) => ({ color: isActive ? "blue" : "black" })}
      >
        Blog
      </NavLink>

      <NavLink
        to="/login"
        style={({isActive}) => ({ color: isActive ? "blue" : "black" })}
      >
        Login
      </NavLink>

      <NavLink
        to="/admin"
        style={({isActive}) => ({ color: isActive ? "blue" : "black" })}
      >
        Admin
      </NavLink>

      <NavLink
        to="/blog/:slug"
        style={({isActive}) => ({ color: isActive ? "blue" : "black" })}
      >
        Blog/:slug
      </NavLink>
    </nav>
  );
}


export default NavBar;
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-blue-600 p-5">
      <nav className="flex gap-6 justify-center">
        <NavLink className="text-white hover:underline" to="/">
          Home
        </NavLink>
        <NavLink className="text-white hover:underline" to="/products">
          Products
        </NavLink>
        <NavLink className="text-white hover:underline" to="/posts">
          Posts
        </NavLink>
        <NavLink className="text-white hover:underline" to="/recipes">
          Recipes
        </NavLink>
        <NavLink className="text-white hover:underline" to="/profile">
          Login Profile
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
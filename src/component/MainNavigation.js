import { Link } from "react-router-dom";
import classes from "./MainNavigation.module.css"; // Assuming you have a CSS module for styles
export default function MainNavigation() {
  return (
    <header className={classes.header}>
    <nav>
      <ul className={classes.list}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/product">Product</Link>
        </li>
        {/* Add more links as needed */}
      </ul>
    </nav>
    </header>
  );
}
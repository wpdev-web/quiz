import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
  <h1>Welcome to the Home Page</h1>
    <nav>
        <Link to="/product">Go to Product Page</Link>
    </nav>
    </>
  );

}
import { Link } from "react-router-dom";
import "../index.css";


const Navbar: React.FC = () => {
return (
<nav className="navbar">
<h1 className="logo">Ekart</h1>
{/* <img
  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLxjv9u2CtuINGiFUkG6y6dmwx57YWRG9iaQ&s"
  className="logo-img"
  alt="Ekart Logo"
/> */}

<div className="nav-links">
<Link to="/">Home</Link>
<Link to="/services">Services</Link>
<Link to="/contact">Contact Us</Link>
</div>
</nav>
);
};


export default Navbar;
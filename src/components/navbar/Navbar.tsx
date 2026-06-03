import styles from "./navbar.module.css";
import logo from "../../assets/logo.png";
import { IoMdSearch } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";
import { IoMdMenu } from "react-icons/io";
import { useState } from "react";
import { IoCloseSharp } from "react-icons/io5";

const Navbar = () => {
  const [nav, setNav] = useState(false);
  return (
    <header className={styles.navbar}>
      <img src={logo} alt="logo" className={styles.logo} />
      <nav>
        <ul
          className={nav ? [styles.menu, styles.active].join(" ") : styles.menu}
        >
          <li>
            <a href="#">Learn More</a>
          </li>
          <li>
            <a href="#">Log In</a>
          </li>
          <li>
            <a href="#">Sign Up</a>
          </li>
          <li>
            <IoMdSearch
              size={25}
              style={{ marginTop: "6px", cursor: "pointer" }}
            />
          </li>
          <li>
            <FaRegUser
              size={25}
              style={{ marginTop: "6px", cursor: "pointer" }}
            />
          </li>
        </ul>
      </nav>
      <div onClick={() => setNav(!nav)} className={styles.bar_btn}>
        {nav ? <IoCloseSharp size={30} /> : <IoMdMenu size={30} />}
      </div>
    </header>
  );
};
export default Navbar;

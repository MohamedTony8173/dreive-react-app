import logo from "../../assets/logo.png";
import styles from "./footer.module.css";
const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container_footer}>
        <img src={logo} alt="logo" />
        <p> &copy; all reserved by MT</p>
      </div>
    </footer>
  );
};
export default Footer;

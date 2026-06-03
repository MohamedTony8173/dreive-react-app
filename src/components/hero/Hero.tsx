import styles from "./hero.module.css";
import { IoMdSearch } from "react-icons/io";

const Hero = () => {
  return (
    <div className={styles.hero}>
      <form className={styles.form}>
        <div className={styles.text}>
          <label>Where</label>
          <input
            type="text"
            placeholder="Search location to go"
            className={styles.text_input}
          />
        </div>
        <div className={styles.from}>
          <span className={styles.border}></span>
          <label>From</label>
          <input type="date" />
        </div>
        <div className={styles.until}>
          <span className={styles.border}></span>
          <label>Until</label>
          <input type="date" />
        </div>
        <div className={styles.search_btn}>
          <IoMdSearch className={styles.icon_search_hero} />
          <button>Search</button>
        </div>
      </form>
    </div>
  );
};
export default Hero;

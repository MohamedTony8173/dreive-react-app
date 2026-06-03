import styles from "./drive.module.css";
import driver from "../../assets/driver.png";

const Drive = () => {
  return (
    <div className={styles.driver}>
      <div className={styles.driver_left}>
        <img src={driver} alt="driver photo" />
      </div>
      <div>
        <h2>
          find your prefect car <span>before you buy </span>
        </h2>
        <p>
          We are making available to our customers a comprehensive one-stop
          solution in ensuring the right tooling equipment reaches you on time
          for your planned input needs. With a fully researched tooling database
          of over 600,000 items,
        </p>
        <button>Browse Car</button>
      </div>
    </div>
  );
};
export default Drive;

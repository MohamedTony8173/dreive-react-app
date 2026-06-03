import styles from "./find.module.css";

type Props = {
  image: string;
  make: string;
};

const Card = ({ image, make }: Props) => {
  return (
    <div className={styles.card}>
      <img src={image} alt={make} />
      <p className={styles.car_name}>{make}</p>
    </div>
  );
};
export default Card;

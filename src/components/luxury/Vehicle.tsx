import styles from "./luxury.module.css";

type Props = {
  image: string;
  make: string;
};
const Vehicle = ({ image, make }: Props) => {
  return (
    <div className={styles.card_vehicle}>
      <img src={image} alt={make} />
      <p>{make}</p>
    </div>
  );
};
export default Vehicle;

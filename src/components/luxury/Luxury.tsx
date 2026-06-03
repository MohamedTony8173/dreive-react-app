import styles from "./luxury.module.css";
import Vehicle from "./Vehicle";

const cars = [
  { id: 1, image: "src/assets/audi1.jpg", make: "audi1" },
  { id: 2, image: "src/assets/audi2.jpg", make: "audi2" },
  { id: 3, image: "src/assets/bmw1.jpg", make: "bmw1" },
  { id: 4, image: "src/assets/bmw2.jpg", make: "bmw2" },
];

const Luxury = () => {
  return (
    <div className={styles.luxury}>
      <h2>Luxury Selection</h2>
      <div className={styles.bg_text}>
        <h3 className="h3">
          select from the top luxury vehicles to{" "}
          <span className={styles.h3_span}>roll in style</span>
        </h3>
      </div>
      <div className={styles.container_vehicle}>
        {cars.map((car) => {
          return <Vehicle image={car.image} make={car.make} key={car.id} />;
        })}
      </div>
    </div>
  );
};
export default Luxury;

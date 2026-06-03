import styles from "./find.module.css";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import Card from "./Card";
const cars = [
  { id: 1, image: "src/assets/audi1.jpg", make: "audi1" },
  { id: 2, image: "src/assets/audi2.jpg", make: "audi2" },
  { id: 3, image: "src/assets/bmw1.jpg", make: "bmw1" },
  { id: 4, image: "src/assets/bmw2.jpg", make: "bmw2" },
  { id: 5, image: "src/assets/marsedes.jpg", make: "marcedes" },
  { id: 6, image: "src/assets/marcedes2.jpg", make: "marcedes2" },
  { id: 7, image: "src/assets/aston1.jpg", make: "aston1" },
  { id: 8, image: "src/assets/aston2.jpg", make: "aston2" },
  { id: 9, image: "src/assets/hyundia1.jpg", make: "hyundia1" },
  { id: 10, image: "src/assets/hyundia2.jpg", make: "hyundia2" },
];
const Find = () => {
  return (
    <div className={styles.find}>
      <div className={styles.heading}>
        <h1 className={styles.find_h1}>Find Your Drive</h1>
        <div className={styles.heading_paragraph_bg}>
          <p className={styles.find_paragraph}>
            <span>Explore the world's largest car sharing marketing</span>
          </p>
        </div>
      </div>
      <div className={styles.swiper_container}>
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y]}
          spaceBetween={10}
          slidesPerView={5}
          navigation
          breakpoints={{
            340: {
              width: 200,
              slidesPerView: 1,
            },
            768: {
              width: 768,
              slidesPerView: 4,
            },
            1040: {
              width: 1040,
              slidesPerView: 5,
            },
          }}
          //   onSlideChange={() => console.log("slide chang")}
          //   onSwiper={(swiper) => console.log(swiper)}
        >
          {cars.map((car) => {
            return (
              <SwiperSlide>
                <Card image={car.image} make={car.make} key={car.id} />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};
export default Find;

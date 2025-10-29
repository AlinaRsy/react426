import s from "./Card.module.css";
import Button from "../../Button/Button";
import { Link } from "react-router";
export default function Card({id, name, price, img }) {
  return (
    <div className={s.card}>
      <div className={s.img}>
        <img src={img} alt="#" />
      </div>
      <h4 className={s.title}>{name}</h4>
      <p className={s.price}>{price}$</p>
      <Link to={`${id}`}>
      {/* <Link to={String(id)}> */}
        <Button text="Подробнее" />
      </Link>
    </div>
  );
}

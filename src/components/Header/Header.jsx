import s from "./Header.module.css";
import Button from "../Button/Button";
import { Link, NavLink } from "react-router";
export default function Header() {
  return (
    <header className={s.header}>
      <div className="container">
        <div className={s.header__inner}>
          <h2 className={s.logo}>LOGO</h2>
          <nav className={s.nav}>
            <NavLink to="/" className={s.nav__item}>
              Главная
            </NavLink>
            <NavLink to="/catalog" className={s.nav__item}>
              Каталог
            </NavLink>
            <p className={s.nav__item}>Корзина</p>
          </nav>
          <Button text='Авторизация'/>
        </div>
      </div>
    </header>
  );
}

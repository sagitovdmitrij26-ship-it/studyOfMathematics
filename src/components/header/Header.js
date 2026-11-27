import { useEffect, useState } from "react";
import Entrance from "../../homePage/entrance/entrance";
import Logo from "../logoSite/Logo";
import "./Header.css";
import { Link } from "react-router-dom";
import { supabase } from "../../supabaseClient";

function Header({ onForm, onSignUp, onHome }) {
  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState("");

  /* Напишем функцию для закрытия профиля */
  const CloseProfile = async () => {
    await supabase.auth.signOut();
    setUserName("");
  };

  /* НАпишем хук useEffect для загрузки данных из supabase (имя вошедшего пользователя) */
  useEffect(() => {
    /* Напишем функцию для загрузки данных из supabase используя async await и встроенный метод
     getUser() из supabase */
    const User_name = async () => {
      /* теперь нужно получить из объекта data объект user и из него получить имя пользователя.
      Воспользуемся методом getUser() из supabase */
      const { data: { user } } = await supabase.auth.getUser();
      setUserName(user?.user_metadata?.name || "");
    };
    User_name();
    const { data: subscription } = supabase.auth.onAuthStateChange(() => {
      User_name();
    });
    return () => {
      subscription.subscription.unsubscribe();
    };

  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);

  };
  return (
    <header className="header">
      <div className="wrap">
        <div className="wrapper"> {/* блок внутри для размера 1280px */}
          <div className='greetings'>
            {userName ? <h3>Добро пожаловать, {userName}</h3> : null}
          </div>
          <div className='HeaderBlocks'>
            {/* Передаём логотип и название как children в компонент Entrance */}
            <Link to="/" onClick={onHome}> {/*  при нажатии на логотип переходим на главную страницу */}
              <Entrance >
                <div className="image">
                  <Logo />
                </div>
              </Entrance>
            </Link>
            <nav>
              <ul>
                <li><Link to="/" onClick={onHome}>Главная</Link></li>
                <li><Link to="/CourseEducational">Курс</Link></li>
                <li><Link to="/CatalogTopics">Темы</Link></li>
                <li><Link to="/ReviewsSection">Отзывы</Link></li>
                <li>Цены</li>
              </ul>
            </nav>
            <div className="action">
              <button className="logIn" onClick={onForm}>
                Войти
              </button>
              <button className='logIn' onClick={CloseProfile}>Выйти</button>
              <button className="signUp" onClick={onSignUp}>Записаться</button>

            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

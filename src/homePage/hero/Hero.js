
import "./Hero.css";
import { useNavigate } from "react-router-dom";


function Hero({ onStart, badgeText }) {
  const navigate = useNavigate();
  return (
    <div className="wrap">
      {" "}
      {/* Wrap для центрирования контента */}
      <div className="hero">
        {" "}
        {/* Контейнер для контента */}
        <div className="heroCopy">
          {" "}
          {/* Контейнер для левой части контента */}
          <div className="heroBadge">
            {" "}
            {/* Контейнер для пояснения назначения сайта */}
            <span></span>
            <h4>{badgeText}</h4>
          </div>
          <h1>Математика, которая наконец становится понятной</h1>
          <div className="heroSub">
            <p>
              Короткая теория, пошаговые разборы и мгновенная проверка. Тренажёр
              покажет, где именно вы ошиблись и что стоит <br /> повторить.
            </p>
          </div>
          {/* Кнопки для начала тренажерa и просмотра программы */}
          <div className="heroCta">
            {/* левая кнопка для начала тренажерa */}
            <button className="btnStart" onClick={() => navigate("/Assessment_of_knowledge")}>
              Диагностировать знания бесплатно <img src="/image/arrow-right.png" alt="Sigma" />
            </button>

          </div>
        </div>
        {/* Контейнер для правой части контента (образец рабочей части) */}
        <div className="heroVisual">
          <div className="subjectsBlock">
            <img
              className="subjectsImage"
              src="/image/subjects-arithmetic-algebra-geometry.jpg"
              alt=""
            />
            <div className="subjectsNames">
              <span>Арифметика</span>
              <span>Алгебра</span>
              <span>Геометрия</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;

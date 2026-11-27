import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Assessment_of_knowledge.css";
/* Импортируем компонент Diagnostic_test из файла diagnostic_test.js */
import Diagnostic_test from "../diagnostic_test/diagnostic_test";
/* импортируем notificationVariants из файла notificationVariants.js  чтобы использовать
уведомление с индексом 3 в массиве в функции handleStart */
import Notification from "../components/notification/Notification";
import notificationVariants from "../components/notification/notificationVariants";

function Assessment_of_knowledge() {
    const navigate = useNavigate();
  /* чтобы собрать все данные, что выбрал пользователь, ниже всех блоков
    сделаем цепочки всех выборов учченика. Для этого для каждого выбора (класс, уровень, предмет) сделаем отдельный useState */
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  /* Создадим состояние для уведомления */
  const [notice, setNotice] = useState(null);
  /* Чтобы запустить кнопку "начать тест", нужно создать состояние, начальное значение которого будет  false */
  const [startTest, setStartTest] = useState(false);
  /* Создадим функцию для кнопки начать тест и вывода уведомления в случая если какое то из полей не заполнено */
  function handleStart() {
    /* запишем условие, если один из шагов не выполнен, то выведем уведомление */
    if (!selectedClass || !selectedLevel || !selectedSubject) {
      setNotice(notificationVariants[3]);
    } else {
      setNotice(null);
      setStartTest(true);
    }
  }
  /* Если startTest true, тогда выводим компонент Diagnostic_test */
  if (startTest) {
    return (
      <Diagnostic_test
        selectedClass={selectedClass}
        selectedLevel={selectedLevel}
        selectedSubject={selectedSubject}
      />
    );
  }
  return (
    <div className="wrap">
      <div className="wrapper ">
        <div className="badge_knowledge">
          <h3>Диагностика знаний</h3>
        </div>
        <div className="text_knowledge">
          <h1>Пройдите тест, чтобы узнать, какую тему надо изучить заново</h1>
          <h5>
            Сначала ученик выбирает класс, уровень и предмет. Потом проходит
            тест и получает результат. Тренажор подбирает задачи и темы исходя
            из результатов теста.
          </h5>
        </div>
        {/* =====================================шаги выбора класса, уровня и предмета===================================== */}
        {/* шаг 1: выбор класса */}
        <div className="class-selection">
          <h2>Шаг 1. Выберите класс:</h2>
          <div className="class_selection">
            {/* к каждой кнопке добавим событие клика, при котором будет вызываться функция setSelectedClass с ар8гуметом */}
            <button onClick={() => setSelectedClass("1 класс")}>1 класс</button>
            <button onClick={() => setSelectedClass("2 класс")}>2 класс</button>
            <button onClick={() => setSelectedClass("3 класс")}>3 класс</button>
            <button onClick={() => setSelectedClass("4 класс")}>4 класс</button>
            <button onClick={() => setSelectedClass("5 класс")}>5 класс</button>
            <button onClick={() => setSelectedClass("6 класс")}>6 класс</button>
            <button onClick={() => setSelectedClass("7 класс")}>7 класс</button>
            <button onClick={() => setSelectedClass("8 класс")}>8 класс</button>
          </div>
        </div>
        {/* шаг 2: выбор уровня */}
        <div className="level-selection">
          <h2>Шаг 2. Выберите уровень:</h2>
          <div className="level_selection">
            {/* передаем в функцию setSelectedLevel значение, которое нажали */}
            <button onClick={() => setSelectedLevel("Базовый")}>Базовый</button>
            <button onClick={() => setSelectedLevel("Средний")}>Средний</button>
            <button onClick={() => setSelectedLevel("Высокий")}>Высокий</button>
          </div>
        </div>
        {/* шаг 3: выбор предмета */}
        <div className="subject-selection">
          <h2>Шаг 3. Выберите предмет:</h2>
          <div className="subject_selection">
            {/* передаем в функцию setSelectedSubject значение, которое нажали */}
            <button onClick={() => setSelectedSubject("Арифметика")}>
              Арифметика
            </button>
            <button onClick={() => setSelectedSubject("Алгебра")}>
              Алгебра
            </button>
            <button onClick={() => setSelectedSubject("Геометрия")}>
              Геометрия
            </button>
            <button>Геометрия</button>
          </div>
        </div>
        {/* ============================================================================================================ */}
        {/* Бэйджик с выбранной информацией */}
        <div className="badge-info">
          <h2>Подтведите ваш выбор:</h2>
          <div className="your_choice">
            <h3>{selectedClass ? selectedClass : "Выберить класс"} </h3>
            <h3>{selectedLevel ? selectedLevel : "Выберить уровень"} </h3>
            <h3>{selectedSubject ? selectedSubject : "Выберить предмет"} </h3>
          </div>
        </div>
        {/* ========================================кнопка для начала теста============================================== */}
        {notice && <Notification variant={notice} />}
        <div className="start-test">
          <button
            onClick={() => {
              navigate({
                pathname: "/diagnostic",
                search: `?class=${encodeURIComponent(selectedClass)}&level=${encodeURIComponent(selectedLevel)}&subject=${encodeURIComponent(selectedSubject)}`,
              });
            }}
          >
            Начать тест
          </button>
        </div>
        {/* ============================================================================================================= */}
      </div>
    </div>
  );
}

export default Assessment_of_knowledge;

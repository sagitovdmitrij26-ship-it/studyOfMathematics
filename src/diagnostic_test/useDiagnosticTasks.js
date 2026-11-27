/* импортируем useState и useEffect */
import { useState, useEffect } from "react";
/* импортируем хук useSearchParams чтобы получить параметры из URL в браузере */
import { useSearchParams } from "react-router-dom";
/* импортируем supabase для работы с базой данных */
import { supabase } from "../supabaseClient";

function useDiagnosticTasks() {
  /* создадим переменную  searchMeanings (поиск значений) из адресной строки */
  const [searchMeanings] = useSearchParams();
  /* создадим переменную selectedLevel (выбранный уровень) из адресной строки */
  const selectedLevel = searchMeanings.get("level");
  /* создадим переменную selectedClass (выбранный класс) из адресной строки */
  const selectedClass = searchMeanings.get("class");
  /* создадим переменную selectedSubject (выбранный предмет) из адресной строки */
  const selectedSubject = searchMeanings.get("subject");
  /* создадим переменную selectedTask (выбранная задача) из адресной строки */
  const selectedTask = searchMeanings.get("task");
  /* создадим useState чтобы обновлять массив полученных вопросов  */
  const [tasks, setTasks] = useState([]); //изначально массив пуст

  /* используем useEffect чтобы принимать 3 строки и возвращать массив вопросов для теста */
  useEffect(() => {
    /* создадим функцию fetchTasks чтобы получить массив вопросов для теста из базы данных  */
    const fetchTasks = async () => {
      /* сначала проверим если ли supabase */
      if (!supabase) {
        return;
      }
      /* создадим переменную let query чтобы получить массив вопросов для теста из базы данных, потому что
            потом используем его в функции select 
            Воспользуемся справочником для получения списка методов supabase 
            (https://supabase.com/docs/reference/javascript/select) */
      let query = supabase
        .from("assessment_tasks") /* метод указывает откуда берем данные */
        .select(
          "*",
        ) /* метод указывает что мы хотим получить все данные из таблицы */
        .eq(
          "level",
          selectedLevel,
        ) /* метод указывает что мы хотим получить данные только для выбранного уровня сложности*/
        .eq(
          "class_name",
          selectedClass,
        ) /* метод указывает что мы хотим получить данные только для выбранного класса*/
        .eq(
          "subject",
          selectedSubject,
        ) /* метод указывает что мы хотим получить данные только для выбранного предмета*/
        .order(
          "id",
        ); /* метод указывает что мы хотим получить данные в порядке возрастания id */
      /* выполним запрос к базе данных */
      const { data, error } = await query;
      /* полученный обратный ответ с базы данных сохраняем в состояние */
      setTasks(
        data ?? [],
      ); /* если data равен null то берется значение пустого массива справа. Потому что у пустого массива
            есть методы списка а у null нет. Это как защита сработает */
    };
    /* вызываем функцию поиска задач ддля теста */
    fetchTasks();
  }, [selectedLevel, selectedClass, selectedSubject]);
  /* теперь выведем return задачи которые получили с базы данных */
  return { tasks, selectedClass, selectedLevel, selectedSubject };
}

export default useDiagnosticTasks;

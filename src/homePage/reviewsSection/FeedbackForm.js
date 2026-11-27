import { useEffect, useState } from "react"; /* подключим хуки состояния и эффекты */
import "./FeedbackForm.css";
import { supabase } from "../../supabaseClient"; /* подключим supabase для работы с базой данных */
import avatarImage from "../../avatarImage.json"; /* подключим avatarImage для работы с аватарами */

function FeedbackForm() {
    const [user, setUser] = useState(null); /* состояние для аккаунта из supabase. Изначально никто не вошел в аккаунт*/
    const [alreadySent, setAlreadySent] = useState(false); /* состояние для того, чтобы проверить, отправлен ли отзыв или нет. Изначально отзыв не отправлен*/
    const [loading, setLoading] = useState(true); /* состояние для загрузки данных из supabase. Изначально загрузка данных из supabase не завершена*/
    const [star, setStar] = useState(0); /* состояние для оценки отзыва. Изначально оценка не выбрана*/
    const [text, setText] = useState(""); /* состояние для текста отзыва. Изначально текст отзыва не написан*/
    const [error, setError] = useState(""); /* состояние для ошибки. Изначально ошибка не возникла*/
    const [sent, setSent] = useState(false); /* состояние для того, чтобы проверить, отправлен ли отзыв или нет. Изначально отзыв не отправлен*/

    useEffect(() => {        

        let ignore = false; /* переменная для игнорирования эффекта, если компонент unmount (выключение компонента) - т.е. 
        компонент не рисуется на странице*/

        const loadUser = async () => { /* создадим функцию для загрузки данных из supabase (имя, аватар, класс). 
            async - асинхронная функция, т.к. мы работаем с базой данных */
            const { data: { user } } = await supabase.auth.getUser();
            /* на строке 25 в объекте data есть объект user,  который содержит данные о текущем пользователе.
            получаем эти данные await из supabase -> раздел аутентификации -> getUser() - встроенный метод в supabase,
            вся документация по методам supabase - https://supabase.com/docs/reference/javascript/auth-getuser */

            /* =================================================================================================== */
                    
            setUser(user); // изменим состояние, что вошел ученик с данными из объекта user из supabase

            if (!user) {
                setLoading(false);
                return;
            }

            const { data: review, error: reviewError } = await supabase
                .from("reviews")
                .select("id")
                .eq("user_id", user.id)
                .maybeSingle();

            if (ignore) {
                return;
            }
            if (!reviewError && review) {
                setAlreadySent(true);
            }
            setLoading(false);
        };

        loadUser();
        const { data: subscription } = supabase.auth.onAuthStateChange(() => {
            setLoading(true);
            loadUser();
        });

        return () => {
            ignore = true;
            subscription.subscription.unsubscribe();
        };
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!user) {
            setError("Войдите в аккаунт, чтобы оставить отзыв");
            return;
        }
        if (!star) {
            setError("Поставьте оценку");
            return;
        }
        if (!text.trim()) {
            setError("Напишите отзыв");
            return;
        }

        const profile = user.user_metadata || {};
        const { error: insertError } = await supabase.from("reviews").insert({
            user_id: user.id,
            full_name: profile.name || "",
            class_school: profile.class_name || "",
            avatar: profile.avatar ?? null,
            star,
            text: text.trim(),
        });

        if (insertError) {
            if (insertError.code === "23505") {
                setAlreadySent(true);
                return;
            }
            setError(insertError.message);
            return;
        }

        setSent(true);
        setAlreadySent(true);
    };

    if (loading) {
        return (
            <form className="feedbackForm">
                <h2>Оставить отзыв</h2>
                <p>Проверяем аккаунт…</p>
            </form>
        );
    }  

    if (!user) {
        return (
            <form className="feedbackForm">
                <h2>Оставить отзыв</h2>
                <p>Войдите в аккаунт. Отзыв сохраняется один раз, с вашим именем, классом и аватаром.</p>
            </form>
        );
    }

    const profile = user.user_metadata || {};
    const avatar = avatarImage.avatars.find((item) => item.id === profile.avatar);

    if (alreadySent) {
        return (
            <form className="feedbackForm">
                <h2>Оставить отзыв</h2>
                <p>{sent ? "Отзыв сохранён." : "Вы уже оставили отзыв."}</p>
            </form>
        );
    }

    return (
        <form className="feedbackForm" onSubmit={handleSubmit}>
            <h2>Оставить отзыв</h2>
            <p>Имя, класс и аватар берутся из вашего аккаунта.</p>

            <div className="feedbackUser">
                {avatar ? <img src={avatar.image} alt={avatar.name} /> : null}
                <div>
                    <h3>{profile.name || "Без имени"}</h3>
                    <p>{profile.class_name || "Класс не указан"}</p>
                </div>
            </div>

            <div className="feedbackStars">
                <span>Оценка</span>
                <div>
                    {[1, 2, 3, 4, 5].map((value) => (
                        <button
                            key={value}
                            type="button"
                            className={value <= star ? "star isOn" : "star"}
                            onClick={() => setStar(value)}
                        >
                            ★
                        </button>
                    ))}
                </div>
            </div>

            <label>
                Отзыв
                <textarea
                    name="text"
                    rows="4"
                    value={text}
                    placeholder="Что понравилось в занятиях?"
                    onChange={(event) => setText(event.target.value)}
                />
            </label>

            {error ? <p className="feedbackError">{error}</p> : null}
            <button type="submit" className="feedbackSubmit">Отправить отзыв</button>
        </form>
    );
}

export default FeedbackForm;

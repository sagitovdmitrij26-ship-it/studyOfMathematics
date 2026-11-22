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

    useEffect(() => { /* напишем эффект для загрузки данных из supabase. Данные - это имя, класс и аватар ученика*/
        if (!supabase) { /* проверка, сществует ли supabase. Это условие для подстраховки, если supabase не работает */
            setLoading(false); /* загрузка false (не выполнена), если supabase не существует */
            return;
        }

        let ignore = false; /* переменная для игнорирования эффекта, если компонент unmount */

        const loadUser = async () => { /* создадим функцию для загрузки данных из supabase (имя, аватар, класс). 
            async - асинхронная функция, т.к. мы работаем с базой данных */
            const { data: userData } = await supabase.auth.getUser();
            const currentUser = userData.user;
            if (ignore) {
                return;
            }
            setUser(currentUser);

            if (!currentUser) {
                setLoading(false);
                return;
            }

            const { data: review, error: reviewError } = await supabase
                .from("reviews")
                .select("id")
                .eq("user_id", currentUser.id)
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

    if (!supabase) {
        return (
            <form className="feedbackForm">
                <h2>Оставить отзыв</h2>
                <p>Нет ключей Supabase. Добавьте .env.local и перезапустите npm start.</p>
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

import { useState } from "react";
import FeedbackForm from "./FeedbackForm";
import ReviewCard from "./reviewCard";
import ReviewsSlider from './ReviewsSlider';
/* блок "отзывы" о сайте */
import "./ReviewsSection.css";

function ReviewsSection({ reviews = [] }) {
  /* Создадим переключатель открыта форма или нет при нажатии на кнопку "Оставить отзыв" */
  const [FeedbackFormOpen, setFeedbackFormOpen] = useState(false);
  return (
    <div className="wrap">
      <div className="wrapper">
        {/* ================================== шапка блока============================ */}
        <div className="reviewsHeader">
          <h3>Отзывы</h3>
          <h2>Ученики и родители о тренажёре</h2>
          <p>Собрали отзывы за последний учебный год.</p>
        </div>
        {/* ======================================подвал блока======================== */}
        <div className="rewiewsFooter">
          <ReviewsSlider reviews = {reviews}/>
        </div>
        <button 
        className="reviewsButton"
        onClick={() => setFeedbackFormOpen(true)}>
          Оставить отзыв
          </button>
        {FeedbackFormOpen && <FeedbackForm />}
        {/* ========================================================================== */}
      </div>
    </div>
  );
}
export default ReviewsSection;

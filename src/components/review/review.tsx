import { RATING_TO_PERCENT_MULTIPLIER } from '../../const/const';
import { Review as ReviewType } from '../../types/review';

type ReviewProps = {
  review: ReviewType;
};

const formatReviewDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });
};

export const Review = ({ review }: ReviewProps) => (
  <li className="reviews__item">
    <div className="reviews__user user">
      <div className="reviews__avatar-wrapper user__avatar-wrapper">
        <img
          className="reviews__avatar user__avatar"
          src={review.user.avatarUrl}
          width="54"
          height="54"
          alt="Reviews avatar"
        />
      </div>
      <span className="reviews__user-name">{review.user.name}</span>
    </div>
    <div className="reviews__info">
      <div className="reviews__rating rating">
        <div className="reviews__stars rating__stars">
          <span style={{ width: `${review.rating * RATING_TO_PERCENT_MULTIPLIER}%` }} />
          <span className="visually-hidden">Rating</span>
        </div>
      </div>
      <p className="reviews__text">{review.comment}</p>
      <time className="reviews__time" dateTime={review.date}>
        {formatReviewDate(review.date)}
      </time>
    </div>
  </li>
);

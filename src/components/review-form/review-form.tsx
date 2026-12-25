import { ChangeEvent, FormEvent, Fragment, useState } from 'react';
import { REVIEW_MAX_LENGTH, REVIEW_MIN_LENGTH, RATING_VALUES, REVIEW_SUBMIT_ERROR_MESSAGE, RATING_TITLES } from '../../const/const';
import { useParams } from 'react-router-dom';
import { useAppDispatch } from '../../hooks';
import { postReviewAction } from '../../store/api-actions';

type ReviewFormData = {
  rating: number;
  comment: string;
};

export const ReviewForm = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState<ReviewFormData>({
    rating: 0,
    comment: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleRatingChange = (evt: ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, rating: Number(evt.target.value) }));
  };

  const handleReviewChange = (evt: ChangeEvent<HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, comment: evt.target.value }));
  };

  const isValid =
    formData.rating > 0 &&
    formData.comment.trim().length >= REVIEW_MIN_LENGTH &&
    formData.comment.trim().length <= REVIEW_MAX_LENGTH;

  const handleReviewFormSubmit = async (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();

    if (!id || !isValid || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      await dispatch(
        postReviewAction({
          offerId: id,
          reviewData: formData,
        })
      ).unwrap();

      setFormData({
        rating: 0,
        comment: '',
      });
    } catch {
      setErrorMessage(REVIEW_SUBMIT_ERROR_MESSAGE);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="reviews__form form"
      onSubmit={(evt) => void handleReviewFormSubmit(evt)}
    >
      <fieldset
        disabled={isSubmitting}
        style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}
      >
        <label className="reviews__label form__label" htmlFor="comment">
          Your comment
        </label>

        <div className="reviews__rating-form form__rating">
          {RATING_VALUES.map((value) => (
            <Fragment key={value}>
              <input
                className="form__rating-input visually-hidden"
                name="rating"
                value={value}
                id={`${value}-stars`}
                type="radio"
                checked={formData.rating === value}
                disabled={isSubmitting}
                onChange={handleRatingChange}
              />
              <label
                className="reviews__rating-label form__rating-label"
                htmlFor={`${value}-stars`}
                title={RATING_TITLES[value]}
              >
                <svg className="form__star-image" width="37" height="33">
                  <use xlinkHref="#icon-star" />
                </svg>
              </label>
            </Fragment>
          ))}
        </div>

        <textarea
          className="reviews__textarea form__textarea"
          id="comment"
          name="comment"
          placeholder="Tell how was your stay, what you like and what can be improved"
          value={formData.comment}
          disabled={isSubmitting}
          onChange={handleReviewChange}
        />

        <div className="reviews__button-wrapper">
          <p className="reviews__help">
            To submit comment please make sure to set{' '}
            <span className="reviews__star">rating</span> and describe your stay
            with at least{' '}
            <b className="reviews__text-amount">
              {REVIEW_MIN_LENGTH} characters
            </b>.
          </p>

          {errorMessage && (
            <p role="alert">{errorMessage}</p>
          )}

          <button
            className="reviews__submit form__submit button"
            type="submit"
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </fieldset>
    </form>
  );
};

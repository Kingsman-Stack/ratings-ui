import { useState } from "react";
import Star from "./Star";
import Modal from "./Modal";

const Rating = ({
   heading = 'Rate your experience',
   color = 'gold',
   feedbackMessages = [ 'Poor', 'Fair', 'Average', 'Good', 'Excellent']
  }) => {
  const [Rating, setRating] = useState(0)
  const [Hover, setHover] = useState(0)
  const [Submitted, setsubmitted] = useState(false)
  const [Comment, setComment] = useState('') // New state for comments

  const stars = Array.from({length: 5}, (_, i) => i + 1)

  const handlesubmit = () =>{
    if (Rating > 0) {
      setsubmitted(true)
    }
  }

  const closeModal = () =>{
    setsubmitted(false)
    setRating(0)
    setHover(0)
    setComment('') // Clear comment when modal closes
  }

  const handleCommentChange = (e) => {
    setComment(e.target.value)
  }

  return (
    <div className="rating-container"> 
      <h2>{heading}</h2>
      <div className="stars">
        {stars.map((star) => (
          <Star
           key={star} 
          star={star}
          rating={Rating}
          hover={Hover}
          color={color}
          ratingClick={setRating}
          ratingHover={setHover}
          ratingLeave={ () => setHover(null)}
           />
        ))}
      </div>
      
      {Rating > 0 && <p className="feedback">
      { feedbackMessages[Rating - 1] }</p>}

      {/* Comment Section */}
      {Rating > 0 && (
        <div className="comment-section">
          <label htmlFor="comment" className="comment-label">
            Tell us more about your experience:
          </label>
          <textarea
            id="comment"
            className="comment-textarea"
            value={Comment}
            onChange={handleCommentChange}
            placeholder="Share your thoughts... (optional)"
            rows={4}
            maxLength={500}
          />
          <div className="character-count">
            {Comment.length}/500 characters
          </div>
        </div>
      )}

      <button className="submit-btn" 
      onClick={handlesubmit}
      disabled={Rating === 0}
      >
        Submit Rating{Comment && ' & Review'}
      </button>

      <Modal 
        isOpen={Submitted} 
        onClose={closeModal}
        Rating={Rating}
        Comment={Comment} // Pass comment to modal
      />
    </div>
  )
}

export default Rating;
const Modal = ({isOpen, onClose, Rating, Comment}) => {
    if (!isOpen) return null

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>Thank You!</h2>
                <p>
                    You rated us {Rating} star{Rating > 1 ? 's' : ''}
                </p>
                
                <p className="thank-you-message">
                    {Comment && Comment.trim() 
                        ? 'Thank you for your review!' 
                        : 'We appreciate your feedback!'}
                </p>
                
                <button className="close-btn" 
                onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    );
}
 
export default Modal;
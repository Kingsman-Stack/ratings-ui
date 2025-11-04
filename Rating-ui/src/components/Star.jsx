const Star = ({ star, rating, hover, color, ratingClick, ratingHover, ratingLeave }) => {
    return <span 
    onClick={() => ratingClick(star)}
    onMouseEnter={() => ratingHover(star)}
    onMouseLeave={ratingLeave}
    className="star"
    style={{ color: star <= (hover || rating) ? color : '#ccc'}}
    >{'\u2605'}
    </span>
}
 
export default Star; 
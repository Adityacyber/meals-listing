import "../index.css";

function MealCard({ meal, onOpen }) {
  const tags = meal?.strTags ? meal.strTags.split(",") : [];

  return (
    <div className="meal-card" onClick={onOpen}>
      <div className="card-img-wrap">
        <img
          className="card-img"
          src={meal.strMealThumb || ""}
          alt={meal.strMeal || ""}
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://placehold.co/600x400/ede6d6/8a7560?text=No+Image";
          }}
        />
        {meal.strCategory ? (
          <div className="card-badge">{meal.strCategory}</div>
        ) : (
          ""
        )}
        {meal.strArea ? <div className="card-area">{meal.strArea}</div> : ""}
      </div>
      <div className="card-body">
        <h3 className="card-title">{meal.strMeal || "Unnamed Meal"}</h3>
        {tags.length ? (
          <div className="card-tags">
            {tags.map((t, i) => (
              <span key={i} className="tag">
                {t.trim()}
              </span>
            ))}
          </div>
        ) : (
          ""
        )}
        <div className="card-footer">
          <span className="card-id">#{meal.idMeal}</span>
          <span className="card-btn">View Recipe →</span>
        </div>
      </div>
    </div>
  );
}

export default MealCard;

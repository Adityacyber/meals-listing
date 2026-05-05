import "../index.css";

function Modal({ meal, onClose }) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      ingredients.push({ name, measure });
    }
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="modal-overlay open" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-header">
          <img
            className="modal-img"
            id="modalImg"
            src={meal.strMealThumb}
            alt={meal.strMeal}
          />
          <div className="modal-header-overlay"></div>
          <div className="modal-header-text">
            <h2 className="modal-title">{meal.strMeal}</h2>
            <div className="modal-meta">
              <span>{meal.strCategory}</span>
              <span>{meal.strArea}</span>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">
          <div className="modal-section-title">Ingredients</div>
          <div className="ingredients-grid">
            {ingredients.map((ing, i) => (
              <div key={i} className="ingredient-chip">
                <span className="ingredient-measure">{ing.measure}</span>
                <span className="ingredient-name">{ing.name}</span>
              </div>
            ))}
          </div>
          <div className="modal-section-title">Instructions</div>
          <div className="instructions-text">{meal.strInstructions}</div>
          {meal.strYoutube && (
            <a
              className="modal-yt-btn"
              href={meal.strYoutube}
              target="_blank"
              rel="noreferrer"
            >
              ▶ Watch on YouTube
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default Modal;

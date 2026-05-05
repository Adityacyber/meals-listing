import { useEffect, useState } from "react";
import MealCard from "./components/MealCard";
import Modal from "./components/Modal";
import "./index.css";

function Meals() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMeal, setSelectedMeal] = useState(null);

  useEffect(() => {
    async function fetchMeals() {
      try {
        const res = await fetch("https://api.freeapi.app/api/v1/public/meals");
        const data = await res.json();

        console.log(data);
        setMeals(data.data.data);
      } catch (err) {
        console.error("Error fetching meals:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMeals();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <section className="hero">
        <h1 className="hero-title">
          Explore the
          <br />
          world through
          <br />
          <em>every meal.</em>
        </h1>
        <p className="hero-sub">
          Recipes from around the globe — browse, filter, and discover what to
          cook next.
        </p>
      </section>
      <main className="grid-section">
        <div className="meals-grid" id="mealsGrid">
          {meals.map((meal) => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              onOpen={() => setSelectedMeal(meal)}
            />
          ))}
          {selectedMeal && (
            <Modal meal={selectedMeal} onClose={() => setSelectedMeal(null)} />
          )}
        </div>
      </main>
    </>
  );
}

export default Meals;

import AnimalShow from "./AnimalShow";
import { useState } from "react";
import "./App.css";

function getRandomNumber() {
  const animals = ["bird", "cat", "cow", "dog", "gator", "horse"];
  return animals[Math.floor(Math.random() * animals.length)];
}
function App() {
  const [animals, setAnimals] = useState([]);

  const handleClick = () => {
    console.log(animals);
    setAnimals([...animals, getRandomNumber()]);
  };

  const renderedAnimals = animals.map((animal, index) => {
    return <AnimalShow type={animal} key={index} />;
  });
  return (
    <div className="app">
      <button onClick={handleClick}>Add Animal</button>
      <div className="animal-list">List of animals: {renderedAnimals}</div>
    </div>
  );
}

export default App;

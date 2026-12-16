import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const cards = [
    {
      id: 1,
      title: "HTML",
      description: "HTML provides the structure of a webpage.",
    },
    {
      id: 2,
      title: "CSS",
      description: "CSS styles and designs a webpage.",
    },
    {
      id: 3,
      title: "React",
      description: "React builds reusable user interface components.",
    },
  ];

  return (
    <div id="home">
      <Header title="React Practice" />

      <main className="container">
        <h1>Reusable React Components</h1>
        <p>Practice components, props, and state.</p>

        <section id="cards" className="card-container">
          {cards.map((card) => (
            <Card
              key={card.id}
              title={card.title}
              description={card.description}
            />
          ))}
        </section>

        <section className="counter">
          <h2>Counter: {count}</h2>

          <Button
            text="Increase Counter"
            onClick={() => setCount(count + 1)}
          />

          <Button
            text="Reset Counter"
            onClick={() => setCount(0)}
          />
        </section>

        <Form />
      </main>

      <Footer name="My React Project" />
    </div>
  );
}

export default App;
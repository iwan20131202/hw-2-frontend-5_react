import React from "react";

// Компонент Greeting
const Greeting = ({ name }) => {
  return <h1>Привіт, {name}!</h1>;
};

// Компонент Message
const Message = ({ text }) => {
  return <p>{text}</p>;
};

// Компонент Button
const Button = ({ onClick }) => {
  return <button onClick={onClick}>Натисни мене</button>;
};

// Головний компонент App
const App = () => {
  const handleClick = () => {
    console.log("Кнопка була натиснута!");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <Greeting name="Іван" />
      <Message text="Це моє довільне повідомлення." />
      <Button onClick={handleClick} />
    </div>
  );
};

export default App;

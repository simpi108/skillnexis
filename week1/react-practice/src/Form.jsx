import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "") {
      setMessage("Please enter your name.");
    } else {
      setMessage(`Hello, ${name}! Form submitted successfully.`);
    }
  }

  return (
    <form className="form" id="contact" onSubmit={handleSubmit}>
      <h2>Contact Form</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button type="submit" className="custom-button">
        Submit
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}

export default Form;
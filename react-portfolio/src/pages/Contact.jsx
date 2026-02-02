

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");

  return (
    <section className="page">
      <h2>Байланыш</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Атыңыз"
      />
      <p>Сиз жаздыңыз: {name}</p>
    </section>
  );
}

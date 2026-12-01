import React, { useState } from "react";

const App = () => {
  let [isDark, setIsDark] = useState(false);

  let [sname, setSname] = useState("");
  let [email, setEmail] = useState("");
  let [pass, setPass] = useState("");

  let handleSubmit = (e) => {
    e.preventDefault();

    console.log({ sname, email, pass });

    console.log("form is submitted");

    setEmail("");
    setPass("");
    setSname("");
  };

  return (
    <>
      <nav>
        <h1>form handling</h1>
        <button onClick={() => setIsDark(!isDark)}>
          {isDark ? "light" : "dark"}
        </button>
      </nav>
      <main className={isDark ? "dark" : ""}>
        <h2>student form</h2>

        <form action="" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="enter ur name"
            value={sname}
            onChange={(e) => setSname(e.target.value)}
          />
          <input
            type="text"
            placeholder="enter ur email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="text"
            placeholder="enter ur password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />

          <button>submit</button>
        </form>
      </main>
    </>
  );
};

export default App;

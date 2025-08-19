import React, { useState } from "react";
import generatePassword from "./generatePassword";

function App() {
  const [password, setPassword] = useState("Initial Password");

  const handleSubmit = (e) => {
    e.preventDefault();
    const { length, uppercase, lowercase, number, symbols } = e.target;
    const generatedPassword = generatePassword({
      length: Number(length.value),
      uppercase: uppercase.checked,
      lowercase: lowercase.checked,
      number: number.checked,
      symbols: symbols.checked,
    });
    setPassword(generatedPassword);
  };

  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(password);
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          height: "100vh",
          width: "100%",
          margin: "auto",
        }}
      >
        <h1>Password Generator</h1>
        <form
          action=""
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          onSubmit={handleSubmit}
        >
          <div>
            <label htmlFor="length"> Specify length </label>
            <input type="number" name="length" id="length" min={8} max={20} />
          </div>
          <div>
            <label htmlFor="uppercase">Need Uppercase ? </label>
            <input type="checkbox" name="uppercase" id="uppercase" />
          </div>

          <div>
            <label htmlFor="lowercase">Need lowercase ?</label>
            <input type="checkbox" name="lowercase" id="lowercase" />
          </div>

          <div>
            <label htmlFor="number">Need Numbers ?</label>
            <input type="checkbox" name="number" id="number" />
          </div>

          <div>
            <label htmlFor="symbols">Need Symbols ?</label>
            <input type="checkbox" name="symbols" id="symbols" />
          </div>

          <button type="submit"> Generate Password </button>
          <button type="button" onClick={handleCopy}>
            Copy Password
          </button>
        </form>
        <div>
          <h2>Generated Password</h2>
          <p> Password : {password}</p>
        </div>
      </div>
    </>
  );
}

export default App;

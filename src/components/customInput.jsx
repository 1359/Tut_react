import { useEffect, useState } from "react";

function CustomInput({
  name,
  email,
  setName,
  setEmail,
  password,
  setPassword,
  addToHistory,
}) {
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    console.log("coponent name: ", name);
    console.log("coponent email: ", email);
    // console.log("coponent password: ", password);
  }, [name, email]);

  function handleShowPassword() {
    setShowPassword(!showPassword);
  }
  function handleChange(e) {
    setName(e.target.value);
  }
  function handleChangeEmail(e) {
    setEmail(e.target.value);
  }
  function handleClearAll() {
    setName("");
    setEmail("");
  }
  function handlePassword(e) {
    setPassword(e.target.value);
  }
  function handleSubmit() {
    if (!name || !email || !password) {
      setMessage("Please fill in all fields.");
    } else {
      addToHistory({ name, email, password });
      setMessage("Submitted! Welcome, " + name + ".");
    }
  }
  return (
    <div>
      {name && email && (
        <h1>
          Your name is {name} and your email is {email}
        </h1>
      )}
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
      />
      <p style={{ color: name.length > 10 ? "red" : "green" }}>
        Total characters are :{name.length}
      </p>
      <input
        type="text"
        placeholder="Enter your email"
        value={email}
        onChange={handleChangeEmail}
      />
      <p style={{ color: email.length < 17 ? "yellow" : "orange" }}>
        The total characters for email is :{email.length}
      </p>
      <input
        type={showPassword ? "password" : "text"}
        placeholder="Enter your password"
        onChange={handlePassword}
        value={password}
      ></input>
      <button onClick={handleShowPassword}>
        {showPassword ? "Show password" : "Hide password"}
      </button>
      <br />
      <button onClick={handleClearAll}>Clear all</button>
      <br />
      <br />

      <button onClick={handleSubmit}>Submit</button>
      {message && <p>{message}</p>}
    </div>
  );
}
export default CustomInput;

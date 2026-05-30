import { useState } from "react";
import CustomInput from "./components/customInput";
function App() {
  const [name, setName] = useState("Sina");
  const [email, setEmail] = useState("Sina@yahoo.com");
  const [password, setPassword] = useState("123");
  const [theme, setTheme] = useState("light");
  const isDark = theme === "dark";
  const [history, setHistory] = useState([]);
  function addToHistory(entry) {
    setHistory([...history, entry]);
    console.log(history);
  }
  return (
    <div style={{ backgroundColor: isDark ? "#000" : "#fff" }}>
      Support
      <button onClick={() => setTheme(isDark ? "light" : "dark")}>show</button>
      <CustomInput
        name={name}
        email={email}
        setName={setName}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        theme={theme}
        addToHistory={addToHistory}
      />
      {history.length > 0 && (
        <div>
          <p>Submitted users:</p>
          <ul>
            {history.map((value, index) => (
              <li key={index}>
                {value.name} | {value.email} | {value.password}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;

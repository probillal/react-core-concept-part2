import "./App.css";
import Counter from "./Counter";
import Friends from "./Friends";
import Team from "./Team";
import Users from "./Users";

function App() {
  function handleClick() {
    alert("Click Button");
  }
  const handleClick2 = () => {
    alert("Click Button 2");
  };
  const handleClick4 = (num) => {
    alert(num + 5);
  };
  return (
    <>
      <Friends></Friends>
      <Users></Users>
      <Team></Team>
      <Counter></Counter>
      <h3>React Core Concept Part 2</h3>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me 2</button>
      <button
        onClick={() => {
          alert("Button Click 3");
        }}
      >
        Click Me 3
      </button>
      <button onClick={() => handleClick4(5)}>Click Me 4</button>
    </>
  );
}

export default App;

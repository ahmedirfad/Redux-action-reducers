import { useSelector, useDispatch } from "react-redux";

function App() {
  const count = useSelector((state) => state.counter.count);
  const dark = useSelector((state) => state.theme.dark);

  const dispatch = useDispatch();

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "40px",
        background: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#000",
        height: "100vh",
      }}
    >
      <h2>Basic Redux Example</h2>

      <h1>Count: {count}</h1>

      {/* Dispatch actions */}
      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>

      <br /><br />

      <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
        Toggle Theme
      </button>
    </div>
  );
}

export default App;

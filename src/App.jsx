import "./App.css";
import Greeting from "./Greeting";

function App() {
  const hour = new Date().getHours();
  return (
    <>
      <Greeting hour={hour} />
    </>
  );
}

export default App;

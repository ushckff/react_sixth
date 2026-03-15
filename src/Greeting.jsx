import "./Greeting.css";

const Greeting = ({ hour }) => {
  let greeting = "";
  let color = "";

  if (hour < 12) {
    greeting = "Доброе утро!";
    color = "morning";
  } else if (hour < 18) {
    greeting = "Добрый день!";
    color = "middle";
  } else {
    greeting = "Добрый вечер!";
    color = "afternoon";
  }

  return <h1 className={color}>{greeting}</h1>;
};

export default Greeting;

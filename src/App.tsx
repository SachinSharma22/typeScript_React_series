// import First from "./components/First"
// import Greet from "./components/Greet"
// import Person from "./components/Person"
// import CounterApp from "./components/CounterApp"
import PersonList from "./components/PersonList";

const App = () => {
  // const personName = {
  //   firstName: "sachin",
  //   lastName: "Sharma",
  // };
  return (
    <div>
      <h1>Welcome to the Vite + React + TypeScript series</h1>
      {/* <First title="I am button" /> */}
      {/* <CounterApp /> */}
      {/* <Greet name="sachin" /> */}
      {/* <Person name={personName} /> */}
      <PersonList />
    </div>
  );
};

export default App;

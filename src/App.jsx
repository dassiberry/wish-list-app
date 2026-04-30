import List from './List';
import './App.css';

function App() {
  const wishItems = [
  { id: 1, value: "A trip to Israel" },
  { id: 2, value: "A new laptop" },
];

return (
    <div className="App">
      <h1>My Wish List</h1>
      <List items={wishItems} />
    </div>
  );
}

export default App;
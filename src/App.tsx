import { Button } from "./components/Button";

function App() {
  return (
    <main>
      <h1>Web Project Starter</h1>
      <p>A template for building React applications.</p>
      <Button onClick={() => alert("clicked")}>Get Started</Button>
      <Button variant="secondary">Learn More</Button>
    </main>
  );
}

export default App;

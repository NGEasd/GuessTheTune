import "./App.css";
import { Header } from "./components/Header";

function App() {
  return (
    <>
      <Header authStatus="guest" />
      <main>{/* HomePage will come here */}</main>
    </>
  );
}

export default App;

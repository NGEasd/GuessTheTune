import "./App.css";
import { Header } from "./components/Header/Header";
import { GamePage } from "./pages/Game/GamePage";

function App() {
  return (
    <>
      <Header authStatus="guest" />
      <main>
        <GamePage />
      </main>
    </>
  );
}

export default App;

import { useRef } from "react";
import Header from "../src/components/Header";
import Hero from "../src/components/Hero";
import Bat from "./components/Bat";

function App() {
  const batRef = useRef(null);

  return (
    <>
      <Header />
      <Hero batRef={batRef} />
      <Bat batRef={batRef} />
    </>
  );
}

export default App;

import Bottles from "./components/bottles/Bottles";
import "./App.css";
import { Suspense } from "react";
const bottlesPromise = fetch("./bottles.json").then((res) => res.json());
function App() {
  return (
    <>
      <Suspense fallback={<h1> Bottles loading...</h1>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  );
}

export default App;

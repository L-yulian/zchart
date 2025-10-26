import { useEffect, useState } from "react";
import { scale } from "./utils";
// import reactLogo from './assets/react.svg'
import "./App.css";
import Head from "./components/Head/Head";
import Box1 from "./components/Box1/Box1";
import Box2 from "./components/Box2/Box2";
import Box3 from "./components/Box3/Box3";
import Box4 from "./components/Box4/Box4";
import Box5 from "./components/Box5/Box5";

function App() {
  const [state, setState] = useState({ scale: 1 });
  useEffect(
    () => {
      setState({ scale: scale() });
      window.addEventListener("resize", () => {
        setState({ scale: scale() });
      });
      return () => {
        window.removeEventListener("resize", () => {
          setState({ scale: scale() });
        });
      };
    },
    // [] 表示只在组件加载时执行一次，后续不监听resize事件
    []
  );
  return (
    <>
      <div
        className="app"
        style={{ transform: `scale(${state.scale}) translate(-50%, -50%)` }}
      >
        <Head />
        <div className="line1">
          <Box1 />
          <Box2 />
          <Box3 />
        </div>
        <div className="line2">
          <Box4 />
          <Box5 />
        </div>
      </div>
    </>
  );
}

export default App;

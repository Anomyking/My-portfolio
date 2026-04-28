import { useState, useEffect } from "react";
import Hero from "./assets/hero";
import TxtFlow from "./assets/txtflow";
import AboutMe from "./assets/aboutMe";
import Sample from "./assets/sample";
import LoadingScreen from "./assets/loadingScreen";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a loading time (e.g., 2.5 seconds)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <Hero></Hero>
      <TxtFlow></TxtFlow>
      <AboutMe></AboutMe>
      <Sample></Sample>
    </>
  );
}

export default App;

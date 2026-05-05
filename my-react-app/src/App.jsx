import { useState, useEffect } from "react";
import Hero from "./assets/hero";
import TxtFlow from "./assets/txtflow";
import AboutMe from "./assets/aboutMe";
import Work from "./assets/Work";
import LoadingScreen from "./assets/loadingScreen";
import Bento from "./assets/bento";
import Faq from "./assets/faq";
import ContactForm from "./assets/form";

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
      <Work></Work>
      <Bento></Bento>
      <Faq></Faq>
      <ContactForm></ContactForm>
    </>
  );
}

export default App;

import React from "react";
import { useLottie } from "lottie-react";
import groovyWalkAnimation from "../public/Animation - 1748099869916.json";

const App = () => {
  const options = {
    animationData: groovyWalkAnimation,
    loop: true,
  };

  const { View } = useLottie(options);

  return <>{View}</>;
};

export default App;

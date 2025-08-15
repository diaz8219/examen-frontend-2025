import React from "react";
import ComponenteTres from "./ComponenteTres";

const ComponenteDos = () => {
  return (
    <main>
      <div className="componente-dos">
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
        <div className="componente-dos__text-block">
          <p className="componente-dos__text-block__text">componente dos</p>
        </div>
      </div>
    </main>
  );
};

export default ComponenteDos;

import React from "react";
import Counter from "./components/Counter";
import NumberList from "./components/NumberList";
import ThemeSwitcher from "./components/ThemeSwitcher";
import DataView from "./components/DataView";
import Sidebar from "./components/Sidebar";
const App: React.FC = () => {
  return (
    <div>
      <Counter />
      <NumberList />\
      <ThemeSwitcher/>
      <DataView/>
      <Sidebar/>
    </div>
  );
};

export default App;

import "./App.css";
import { images } from "./db/images";
import { generateRandomNumbers } from "../common/utils/common.utils";
import Home from "./module/home/home";

function App() {
  const idx = generateRandomNumbers(images?.length);
  const bgImg = images?.[idx]?.image;

  return (
    <div style={{ backgroundImage: `url("${bgImg}")` }} className="app">
      <Home />
    </div>
  );
}

export default App;

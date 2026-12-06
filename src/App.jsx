import "./index.css";
import Portfolio from "./Portfolio.jsx";
import TechStack from "./TechStack.jsx";
import Angazmani from "./Angazmani.jsx";
import Certifikati from "./Certifikati.jsx";
import Timeline from "./Timeline.jsx";
import Kontakt from "./Kontakt.jsx";
import Linkovi from "./Linkovi.jsx";


const App = () => {
  return (
    <>
      <div className="divMain">
        <div>
          <Linkovi />
        </div>
        <div className="divHeading">
          <h1 className="heading">Maja Lojo</h1>
        </div>
        <div>
          <Timeline />
        </div>
        <div>
          <TechStack />
        </div>
        <div>
          <Angazmani />
        </div>

        <div>
          <Certifikati />
        </div>

        <div>
          <Portfolio />
        </div>
        
        <div>
          <Kontakt />
        </div>
      </div>
    </>

  )

}
export default App;


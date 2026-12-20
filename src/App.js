import {BrowserRouter, Route, Routes} from "react-router-dom";
import Home from "./pages/home";
import Imprint from "./pages/imprint";
import Privacy from "./pages/privacy";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/imprint" element={<Imprint />} />
                <Route path="/datenschutz" element={<Privacy />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
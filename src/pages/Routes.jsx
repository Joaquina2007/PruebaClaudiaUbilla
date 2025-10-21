import { Routes, Route } from "react-router-dom";
import InformacionEst from "./informacion";
import ResumenEst from "./resumen";
export default function RoutesApp(){
/*esta es la pagina que se insertar los links y sirven directamente en el navbar*/
    return(
        <Routes>
            <Route path="/" element={ <InformacionEst/> } />
            <Route path="/resumen" element={ <ResumenEst/> } />
        </Routes>
    )

}
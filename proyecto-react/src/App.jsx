
import Saludo from "./components/Saludo";
import TarjetaUsuario from "./components/TarjetaUsuario";
import {useState} from "react";
 
function App() {
  return (
    <div>
      <h1>Lista de Jugadores</h1>
      <TarjetaUsuario nombre="papu" juegoFavorito="StreetFighters" />
      <TarjetaUsuario nombre="Ospina" juegoFavorito="clashRoyale" />
      <TarjetaUsuario nombre="Petro" juegoFavorito="Los Sims 4" />
    </div>
  );
}

export default App;
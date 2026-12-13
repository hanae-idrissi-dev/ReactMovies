import React, { useState } from 'react'
import './Router';
import "./Connecter.css"
import AfficherMovies from "../movies/Movies"
import {  useNavigate } from 'react-router-dom';
function Connecter() {
  const navigate = useNavigate();
     const [fichier, setFichier] = useState(null);
  const [valide,setvalide]=useState(false);
  const [password,setpassword]=useState("");
  const  [name,setname]=useState("");
  const [Email,setEmail]=useState("");
   function Effacer(){
    setname("");
    setpassword("");
     setEmail("");
   }

  return (
    <div   >
    <form style={{alignItems:"flex-start"}}>
        <label >fullname:<input type='text'     value={name} onChange={(n) => setname(n.target.value)} /></label> <br></br>
<label> Email: <input type='text' value={Email} onChange={(e) => setEmail(e.target.value)} /></label><br></br>
  <label> password: <input type='text' value={password} onChange={(p) => setpassword(p.target.value)} /></label><br></br>
  <button type='button' onClick={()=>navigate("/movies")}>S'incrire</button>

    </form>

    </div>
  )
}
export default Connecter;

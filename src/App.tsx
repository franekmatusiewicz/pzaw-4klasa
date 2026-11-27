import { useState } from "react";

function CharacterForm(){
  function handleSubmit(event: React.SubmitEvent){
    event.preventDefault();
    if(imiePostaci.length > 3 && imiePostaci.length <= 20){
      
    }
  
  }
  const[imiePostaci,SetImiePostaci] = useState("");
  const[rasaPostaci,SetRasaPostaci] = useState("czlowiek");
  const[klasaPostaci,SetKlasaPostaci] = useState("wojownik");
  const[poziomPostaci,SetPoziomPostaci] = useState(Number)
  const[opis,SetOpis] = useState("")
  return(
    <div>
        <form>
            <label htmlFor="postac">Imię postaci: </label>
            <input type="text" id="postac" value={imiePostaci} onChange={(e)=>{SetImiePostaci(e.target.value)}}/><br/>
            <label htmlFor="rasa">Rasa postaci: </label>
            <select id="rasa" value={rasaPostaci} onChange={(e)=>{SetRasaPostaci(e.target.value)}}>
                <option value="czlowiek">Człowiek</option>
                <option value="elf">Elf</option>
                <option value="krasnolud">Krasnolud</option>
                <option value="ork">Ork</option>
            </select><br/>
            <label htmlFor="klasa">Klasa postaci: </label>
            <select id="klasa" value={klasaPostaci} onChange={(e)=>{SetKlasaPostaci(e.target.value)}}>
                <option value="wojownik">Wojownik</option>
                <option value="mag">Mag</option>
                <option value="lucznik">Łucznik</option>
            </select><br/>
            <label htmlFor="poziom">Poziom</label>
            <input type="number" id="poziom" value={poziomPostaci} onChange={(e)=>{SetPoziomPostaci(Number(e.target.value))}}/><br/>
            <label htmlFor="opis">Opis</label>
            <textarea id="opis"></textarea><br/>
            <label htmlFor="publiczna">Postać publiczna</label>
            <input type="checkbox" id="publiczna" defaultChecked value={opis} onChange={(e)=>{SetOpis(e.target.value)}}/><br/>
            <button type="submit">Stwórz postać</button>
        </form>
    </div>
  )
}

function App(){
  return(
    <div><CharacterForm/></div>
)
  

}
export default App;
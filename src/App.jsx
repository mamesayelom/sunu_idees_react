import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
function App() {

  //Tu utilises useState quand les données peuvent changer et tu veux que l’UI se mette à jour automatiquement. ex: lors de l'ajout, la modification ou la suppression d'une idee
  //le state:c'est les dnnees c'est a dire l'etat du composant
  const [idees, setIdees] = useState([
 {
  id:1,
  title:"Idée 1",
  description:"Description",
  vote:0
 },
 {
  id:2,
  title:"Idée 2",
  description:"Description",
  vote:0
 }
])

function compteur(id){

 setIdees(
   idees.map(idee =>
     idee.id === id
     ? {...idee, vote: idee.vote + 1}
     : idee
   )
 )

}

  //Ce que l’UI doit afficher
  return (
    <BrowserRouter>

      {/* le composant qui contient la configuration des routes et tu doit passer les idees et une fonction qui reçoit l’id au moment du clic*/}
      <AppRoutes idees={idees} compteurVote={compteur} />

    {/* Avec <BrowserRouter>, tu dis a React surveille l'adresse dans le navigateur et laisse mes composants réagir aux changements d'URL. Donc ton application a la capacité de changer de page sans recharger toute la page.
        Sans BrowserRouter, React ne sait pas gérer les routes et donc les changements d’URL ne sont pas gérés côté React Router.
    */}
    </BrowserRouter>
  );
}

export default App;
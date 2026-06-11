import { useParams } from "react-router-dom";

function DetailIdee({ idees }) {

  const { id } = useParams();
  const ideeById = idees.find(
    idee => idee.id === Number(id)
  );
  console.log("je suis la"+ideeById);
  

  return (
    <div>
      <h1>Détail de l'idée</h1>
      
      <h2>{ideeById.title}</h2>
      <p>{ideeById.description}</p>
    </div>
  );
}

export default DetailIdee;
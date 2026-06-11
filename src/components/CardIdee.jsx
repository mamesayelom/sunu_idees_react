import "./CardIdee.css";
import { Link } from "react-router-dom";

function CardIdee({title, description, vote, voter,id}) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>
      <p>Votes : {vote}</p>
      <button onClick={voter}>Voter</button>
      <Link to={`/idee/${id}`}>
        Voir détail
      </Link>
    </div>
  )
}

export default CardIdee
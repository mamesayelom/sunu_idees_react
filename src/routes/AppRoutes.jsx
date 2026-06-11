import { Routes, Route } from "react-router-dom";

import CardIdee from "../components/CardIdee";
import DetailIdee from "../pages/DetailIdee";


function AppRoutes({ idees, compteurVote }) {

  return (
    <Routes>

      <Route
        path="/"
        element={
          <>
            {idees.map(idee => (
              <CardIdee
                key={idee.id}
                id={idee.id}
                title={idee.title}
                description={idee.description}
                vote={idee.vote}
                voter={() => compteurVote(idee.id)}
              />
            ))}
          </>
        }
      />


      <Route
        path="/idee/:id"
        element={<DetailIdee idees={idees} />}
      />


    </Routes>
  );
}


export default AppRoutes;
import { useEffect, useState } from "react";
import { db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

function TablaConsultas() {

  const [consultas, setConsultas] = useState([]);

  const obtenerConsultas = async () => {

    const querySnapshot = await getDocs(
      collection(db, "consultas")
    );

    const datos = [];

    querySnapshot.forEach((doc) => {
      datos.push({
        id: doc.id,
        ...doc.data()
      });
    });

    setConsultas(datos);
  };

  useEffect(() => {
    obtenerConsultas();
  }, []);

  return (
    <div>
      <h2>Consultas</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
          </tr>
        </thead>

        <tbody>

          {consultas.map((item) => (
            <tr key={item.id}>
              <td>{item.nombre}</td>
              <td>{item.correo}</td>
            </tr>
          ))}

        </tbody>
      </table>
    </div>
  );
}

export default TablaConsultas;
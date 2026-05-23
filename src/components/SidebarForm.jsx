import { useState } from "react";
import { db } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore"; 

function SidebarForm() {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");

  const guardarDatos = async (e) => {
    e.preventDefault();

    try {

      await addDoc(collection(db, "consultas"), {
        nombre,
        correo,
        fecha: new Date()
      });

      alert("Datos guardados");

      setNombre("");
      setCorreo("");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={guardarDatos}>
      <h2>Formulario</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="email"
        placeholder="Correo"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
      />

      <button type="submit">
        Guardar
      </button>
    </form>
  );
}

export default SidebarForm;
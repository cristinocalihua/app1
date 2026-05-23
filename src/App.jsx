import { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import SidebarForm from "./components/SidebarForm";
import TablaConsultas from "./components/TablaConsultas";
import './App.css'
import { db } from './firebaseConfig';
import { collection, addDoc, getDocs } from "firebase/firestore";

import 'bootstrap-icons/font/bootstrap-icons.css';

/** 
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

function App() {
  return (
    <div className="container">
      <aside className="sidebar">
        <SidebarForm />
      </aside>

      <main className="content">
        <TablaConsultas />
      </main>
    </div>
  );
}**/

function App() {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [usuarios, setUsuarios] = useState([]);

  // Obtener datos de Firebase
  const obtenerUsuarios = async () => {

    const querySnapshot = await getDocs(collection(db, "consultas"));

    const datos = [];

    querySnapshot.forEach((doc) => {
      datos.push({
        id: doc.id,
        ...doc.data()
      });
    });

    setUsuarios(datos);
  };

  // Guardar usuario
  const guardarUsuario = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "consultas"), {
      nombre,
      correo
    });

    setNombre("");
    setCorreo("");

    obtenerUsuarios();
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  return (
    <div className="container-fluid">

      <div className="row vh-100">

        {/* FORMULARIO */}
        <div className="col-md-3 bg-light p-4 border-end">

          <h3 className="mb-4">
            Nuevo Usuario
          </h3>

          <form onSubmit={guardarUsuario}>

            <div className="mb-3">
              <label className="form-label">
                Nombre
              </label>

              <input
                type="text"
                className="form-control"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Correo
              </label>

              <input
                type="email"
                className="form-control"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>

            <button
              className="btn btn-primary w-100"
              type="submit"
            >
              Guardar
            </button>

          </form>
        </div>

        {/* TABLA */}
        <div className="col-md-9 p-4">

          <h2 className="mb-4">
            Consultas Firebase
          </h2>

          <table className="table table-striped table-bordered">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th></th>
                <th></th>
              </tr>
            </thead>

            <tbody>

              {usuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td>{usuario.id}</td>
                  <td>{usuario.nombre}</td>
                  <td>{usuario.correo}</td>
                  <td>
                    <button className="btn btn-warning me-2">
                      <i className="bi bi-pencil-square"></i>
                    </button>
                  </td>
                  <td>
                    <button className="btn btn-danger">
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default App

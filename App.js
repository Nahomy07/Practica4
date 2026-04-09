import Contador from "./components/Contador";
import MOT from "./components/MOT";

function App() {
  return(
    <main style={{padding: '2rem', textAlign: 'center'}}>
      <section>
        <h2>Ejercicio 2: Contador</h2>
          <Contador/>
      </section>

      <section>
        <h2>Ejercicio 3: Mostrar/Ocultar texto</h2>
        <MOT/>
      </section>
    </main>
  );
}

export default App;

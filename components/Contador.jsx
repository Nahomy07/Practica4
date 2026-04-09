import React, {useState} from "react";

function Contador() {
    //inicalizar el estado en 0
    const [Contador, setContador] = useState(0);

    //funcion para incrementar
    const incrementar = () => {
        setContador(prev => prev + 1);
    };

    //funcion para decrementar
    const decrementar = () => {
        setContador(prev => (prev > 0 ? prev - 1 : 0));
    };

    return(
        <div style={{padding: '20px', textAlign: 'center'}}>
            <h2>Contador: {Contador}</h2>
             {/* botones para actualizar el estado */}
            <button onClick={incrementar}>Incrementar</button>
            <button onClick={decrementar}>Decrementar</button>
        </div>
    );
}

export default Contador;
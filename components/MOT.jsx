import react, {useState} from "react";

function MOT() {
    //estado boleano
    const [Mostrar, setMostrar] = useState(false);

    //funcion para alternar true/false
    const Mostrarrr = () => {
        setMostrar(prev => !prev);
    };

    return(
        <div>
            <button onClick={Mostrarrr}>
                {Mostrar ? 'Ocultar mensaje' : 'Mostrar mensaje'}
            </button>

            {/* Renderizado condicional */}
            {Mostrar && (
                <p style={{ marginTop: '12px', color: '#2563eb', fontWeight: 'bold' }}>
                    ¡Hola! Este es el mensaje que aparece y desaparece.
                </p>
            )}
        </div>
    );
}

export default MOT;
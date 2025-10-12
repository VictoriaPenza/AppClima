window.addEventListener('load', () => {
    const API_KEY = "c5c6d8418bb8908706205a754634ba0e";

    // Elementos del DOM
    const temperaturaValor = document.getElementById('temperatura-valor');
    const temperaturaDescripcion = document.getElementById('temperatura-desc');
    const ubicacion = document.getElementById('ubicacion');
    const iconoAnimado = document.getElementById('iconoAnimado');
    const velocidadViento = document.getElementById('velocViento');

    const botonBuscar = document.getElementById('buscar');
    const selectProvincia = document.getElementById('provincia');

    // Función para pedir el clima por provincia
    function obtenerClima(provincia) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${provincia},AR&appid=${API_KEY}&units=metric&lang=es`;

        fetch(url)
            .then(res => res.json())
            .then(data => {
                if (data.cod !== 200) {
                    ubicacion.textContent = "No se encontró clima para esa provincia";
                    temperaturaValor.textContent = "";
                    temperaturaDescripcion.textContent = "";
                    velocidadViento.textContent = "";
                    iconoAnimado.src = "";
                    return;
                }

                const temp = Math.round(data.main.temp);
                const desc = data.weather[0].description;
                const ubi = data.name;
                const velViento = data.wind.speed;
                const iconoCode = data.weather[0].icon;

                temperaturaValor.textContent = `${temp} °C`;
                temperaturaDescripcion.textContent = desc.charAt(0).toUpperCase() + desc.slice(1);
                ubicacion.textContent = `${ubi}, AR`;
                velocidadViento.textContent = `${velViento} m/s`;

                const urlIcono = `http://openweathermap.org/img/wn/${iconoCode}@4x.png`;
                iconoAnimado.src = urlIcono;

                console.log(data);
            })
            .catch(error => {
                console.error("Error al obtener el clima:", error);
                ubicacion.textContent = "Error al conectar con la API.";
            });
    }

    // Evento del botón
    botonBuscar.addEventListener('click', () => {
        const provinciaSeleccionada = selectProvincia.value;
        obtenerClima(provinciaSeleccionada);
    });

    // Clima inicial: Corrientes
    obtenerClima("Corrientes");
});

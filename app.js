window.addEventListener('load', () => {
    const API_KEY = "c5c6d8418bb8908706205a754634ba0e"; 
    
    // Coordenadas CORRIENTES
    const LATITUD = -27.46784; 
    const LONGITUD = -58.8344;
    
    // Elementos del DOM
    const temperaturaValor = document.getElementById('temperatura-valor');
    const temperaturaDescripcion = document.getElementById('temperatura-desc');
    const ubicacion = document.getElementById('ubicacion');
    const iconoAnimado = document.getElementById('iconoAnimado');
    const velocidadViento = document.getElementById('velocViento');
    
    // URL de la API de OpenWeatherMap
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${LATITUD}&lon=${LONGITUD}&appid=${API_KEY}&units=metric&lang=es`;
    
    // Llamada a la API usando `fetch`
    fetch(url)
        .then(response => {
            // Convierte la respuesta a formato JSON
            return response.json();
        })
        .then(data => {
            // Extrae los datos relevantes de la respuesta
            const temp = Math.round(data.main.temp);
            const desc = data.weather[0].description;
            const ubi = data.name;
            const velViento = data.wind.speed;
            const iconoCode = data.weather[0].icon;

            // Muestra los valores en el HTML
            temperaturaValor.textContent = `${temp} °C`;
            temperaturaDescripcion.textContent = desc.charAt(0).toUpperCase() + desc.slice(1);
            ubicacion.textContent = ubi + ", AR";
            velocidadViento.textContent = `${velViento} m/s`;

            // Establece el icono del clima
            const urlIcono = `http://openweathermap.org/img/wn/${iconoCode}@4x.png`;
            iconoAnimado.src = urlIcono;

            console.log(data); // Para ver toda la respuesta en la consola
        })
        .catch(error => {
            // Muestra un mensaje de error si la llamada a la API falla
            console.error("Error al obtener los datos del clima:", error);
            ubicacion.textContent = "Error: Clave API inválida o problema de conexión.";
        });
});
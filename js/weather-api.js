

const APIKEY = import.meta.env.VITE_APIKEY;

export async function getWeather(city) {
       let datos;
       let url1 = `https://api.weatherapi.com/v1/current.json?q=${city}&lang=es&key=${APIKEY}`;
       let url2 = `https://api.weatherapi.com/v1/forecast.json?q=${city}&days=5&lang=es&key=${APIKEY}`;

       let links = [url1, url2];
       

       let promesasList = links.map(url =>{
              return fetch(url)
       })
       try {
              const respuestas = await Promise.all(promesasList);
              for(const respuesta of respuestas ){

                     if(!respuesta.ok) throw new Error(`HTTP Error Status: ${respuesta.status}`);
              }

              datos = await Promise.all(respuestas.map((r) => {
                     return r.json(); 
              }))        

              console.log(datos);
              
              return datos;

              
              
       } catch (error) {
              console.error(error);          
       }
}



 //getWeather ("Bogota");







/*
async function getWeather() {
       

       try {
              const respuesta = await fetch(e);
              if(!respuesta.ok) throw new Error(`HTTP Error Status: ${respuesta.status}`);

              const resultado = await respuesta.json();

             console.log(resultado);
       } catch (error) {
              console.error(error);
       }
} */


/*  
Widget1:
Ciudad (Madrid) = name  (by City)
País = sys.country  (by City)
Grados C° = main.temp (by City)
Icono = weather.0.icon (by City)
Temperatura mínima = main.temp_min
Temperatura máxima = main.temp_max

Widget2:
Pronóstico de hoy (Pueden ser hasta 6 elementos, cada uno contiene la hora, ícono y grado C°)
hora = list.2 , 3, 4, 5, 6 (by lati y long)

Widget3:
Condiciones de aire:
       Sensación Real, grado C° = main.feels_like
       Humedad = humidity
       Viento (velocidad 0.2 km/h) = wind.speed
       Índice UV (int) 

Widget4:
Pronóstico de los próximos 5 días
       (Mañana, soleado, 29/11) x5 = list[index].dt_txt "2025-11-30 00:00:00"  --> el formato sería;

       (día siguiente, icono (list[i].weather[0].icon), descripcion (list[i].weather[0].description)  by lati y long
       */




/*


const APIKEY = "a32fa40eadaf4cc09e9183403253011";

// La función debe aceptar la ciudad como argumento
async function getWeather(city) {
    
    // 1. URLs base para los endpoints (forecast y current)
    const baseUrls = [
        "http://api.weatherapi.com/v1/current.json",
        "http://api.weatherapi.com/v1/forecast.json"
    ];

    // 2. Usamos .map para crear un ARRAY DE PROMESAS (las solicitudes fetch)
    const fetchPromises = baseUrls.map(endpoint => {
        // Construimos la URL completa para cada solicitud usando el argumento 'city'
        const fullUrl = `${endpoint}?key=${APIKEY}&q=${city}&lang=es&days=3`;
        
        // Hacemos el fetch y retornamos la promesa
        return fetch(fullUrl);
    });

    try {
        // 3. Promise.all espera a que TODAS las promesas se resuelvan
        const respuestas = await Promise.all(fetchPromises);

        // 4. Verificamos errores HTTP en el grupo de respuestas
        for (const respuesta of respuestas) {
            if (!respuesta.ok) {
                // Si una falla, lanzamos un error que será capturado por el catch
                throw new Error(`HTTP Error Status: ${respuesta.status}`);
            }
        }

        // 5. Convertimos todas las respuestas a JSON en paralelo
        const resultadosJson = await Promise.all(
            respuestas.map(r => r.json())
        );

        // resultadosJson es un array que contiene [datos_current, datos_forecast]
        console.log("Datos del Clima Actual:", resultadosJson[0]);
        console.log("Datos del Pronóstico:", resultadosJson[1]);
        
        return resultadosJson;

    } catch (error) {
        console.error("Error al obtener datos:", error);
    }
}

// Ejemplo de uso
getWeather("Lima");


*/
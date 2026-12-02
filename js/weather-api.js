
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

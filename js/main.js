import "../styles/main.css";
import { getWeather } from "./weather-api.js";


const categoryButtons = document.querySelectorAll("button[data-category]");

const ciudadInput = document.querySelector(".search");
const mainContent = document.querySelector(".main-content")



categoryButtons.forEach((btn) => {
       btn.addEventListener("click", () => {
              const category = btn.dataset.category;
              categoryButtons.forEach((b) => b.classList.remove("active"));
              btn.classList.add("active");

              if (category === "weather")
                     inputSearch.placeholder = "Buscar una ciudad";
              else if (category === "movies")
                     inputSearch.placeholder = "Buscar una pelicula";
       });
});


const buscarBoton = document.querySelector(".enter");

function ordenarFechas(fechaDevuelta){
              
              const fecha = new Date(fechaDevuelta);
              const nombreDias = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo']
              const diaNombreApiW4 = nombreDias[fecha.getDay()];
              const diaNumeroApiW4 = fecha.getDay();
              const mesApiW4 = fecha.getMonth() + 1;

              return {nombre: diaNombreApiW4, fecha: `${diaNumeroApiW4}/${mesApiW4}`};
       }


function generarLayaoutClima(datosActual, datosFuturos) {


       //        ------------------------------WIDGET 1 --------------------

       const ciudadApi = datosActual.location.name;
       const paisApi = datosActual.location.country;
       const tempApi = datosActual.current.temp_c;
       const iconoApi = datosActual.current.condition.icon;
       const descripcionApi = datosActual.current.condition.text;


       const widget1 =  ` 
                     <div class="widget1">
                            <div class="widget1-column1">
                                   <span class="ciudad">${ciudadApi}</span>
                                   <span class="pais">${paisApi}</span>
                            </div>
                            <div class="widget1-column2">
                                   <div class="temp-icono">
                                          <div class="temp">${tempApi} °C</div>
                                          <img src="https:${iconoApi}" alt="icono" class="icono">
                                   </div>
                                   <div class="descripcion-clima">
                                          ${descripcionApi}
                                   </div>
                            </div>
                     </div>
       
       `;


       let itemsWidget2 = ' ';

       for(let i=0; i<24 ;  i++){

              if( (i%3) === 0){
                     let horas = datosFuturos.forecast.forecastday[0].hour[i].time;
                     let horasApiW2 = horas.split(" ")[1];      // aqui slip hace que separe la cadena en dos dependiendo de lo que se ponga en el argumento y agarre la segunda particion
                     let iconApiW2 = datosFuturos.forecast.forecastday[0].hour[i].condition.icon;
                     let tempApiW2 =
                            datosFuturos.forecast.forecastday[0].hour[i]
                                   .temp_c;

                     itemsWidget2 += `
              
                            <li class="item-clima">
                                   <span style="background-color: black;">${horasApiW2}</span>
                                   <img src="https:${iconApiW2}" class="icono2">
                                   <span style="background-color: black;">${tempApiW2} °C</span>
                            </li>
              `;

              }
       }

       const widget2 = `
                     <div class="widget2">
                            <h3 class="widget2-titulo">Pronosticos del dia</h3>
                            <ul class="lista-separada">
                                   ${itemsWidget2}
                            </ul>
                     </div>
       `;

       // ---------------- WIDGET 3 ----------------------

       const sensacion = datosActual.current.feelslike_c;
       const humedad = datosActual.current.humidity;
       const vientos = datosActual.current.wind_kph;
       const uv = datosActual.current.uv;



       const widget3 = `
       
                     <div class="widget3">
                            <h3 class="widget3-titulo">
                                   Condiciones de aire
                            </h3>
                            <div class="parametros-aire">
                                   <div class="widget3-item">
                                          <div class="parametro-titulo" style="background-color: rgb(57, 56, 106);">
                                                 Sensacion Real
                                          </div>
                                          <div class="parametro-valor" style="background-color: black;">
                                                 ${sensacion} °C
                                          </div>
                                   </div>
                                   <div class="widget3-item">
                                          <div class="parametro-titulo" style="background-color: rgb(57, 56, 106);">
                                                 Humedad
                                          </div>
                                          <div class="parametro-valor" style="background-color: black;">
                                                 ${humedad}%
                                          </div>
                                   </div>
                                   <div class="widget3-item">
                                          <div class="parametro-titulo" style="background-color: rgb(57, 56, 106);">
                                                 Vientos
                                          </div>
                                          <div class="parametro-valor" style="background-color: black;">
                                                 ${vientos} Km/h
                                          </div>
                                   </div>
                                   <div class="widget3-item">
                                          <div class="parametro-titulo" style="background-color: rgb(57, 56, 106);">
                                                 Indice UV
                                          </div>
                                          <div class="parametro-valor" style="background-color: black;">
                                                 ${uv}
                                          </div>
                                   </div>
                            </div>
                     </div>
       
       `; 

// --------------------------- WIDGET4------------------------


let itemsW4 = '';
const listaDias = datosFuturos.forecast.forecastday;

// DEBUG: Esto te demostrará en la consola cuántos días llegaron realmente (seguro dirá 3)
console.log("Días recibidos de la API:", listaDias.length);

for (let i = 0; i < listaDias.length; i++) {
       const iconApiW4 =
              datosFuturos.forecast.forecastday[i].day.condition.icon;
       const descripcionApiW4 =
              datosFuturos.forecast.forecastday[i].day.condition.text;
       let fecha = datosFuturos.forecast.forecastday[i].date;
       const diaApiW4 = ordenarFechas(fecha).nombre;
       const fechaApiW4 = ordenarFechas(fecha).fecha;

       itemsW4 += `
                     <li class="widget4-item" style="background-color: brown;">
                            <div class="w4-item-dia" style="background-color: black;">
                                   ${diaApiW4}
                            </div>
                            <div class="w4-icon-y-titulo">
                                   <img src="https:${iconApiW4}" class="w4-item-icon">
                                          <div class="w4-iconTitulo" style="background-color: black;">${descripcionApiW4}
                                          </div>
                                   </div>
                            <div style="background-color: blue;">${fechaApiW4}</div>
                     </li>

       `;
}
const widget4 = `
                     <div class="widget4">
                            <h3 class="widget4-titulo" style="background-color: aqua;">
                                   Pronostico de los 5 dias siguientes
                            </h3>
                            <ul class="widget4-lista">
                                   ${itemsW4}
                            </ul>
                     </div>
`;

   return widget1 + widget2 + widget3 + widget4;    
}

buscarBoton.addEventListener("click", async () => {
       const ciudadBuscada = ciudadInput.value.trim();

       if(!ciudadBuscada){
              alert("ESCRIBA UNA CIUDAD");
              return;
       }
       mainContent.innerHTML = '<h2 style="color:white">Cargando datos...</h2>';
       const datos = await getWeather(ciudadBuscada);

       if(datos){
              const htmlGenerado = generarLayaoutClima(datos[0], datos[1]);
              mainContent.innerHTML = htmlGenerado;

       }
       else {
        mainContent.innerHTML = '<h2 style="color:red">Ciudad no encontrada</h2>';
    }

       }
);



/* WIDGET 1

                     <div class="widget1">
                            <div class="widget1-column1">
                                   <span class="ciudad">Ciudad</span>
                                   <span class="pais">Pais</span>
                            </div>
                            <div class="widget1-column2">
                                   <div class="temp-icono">
                                          <div class="temp">20 °C</div>
                                          <img src="/src/images/icono.png" alt="icono" class="icono">
                                   </div>
                                   <div class="descripcion-clima">
                                          Parcialmente soleado
                                   </div>
                            </div>
                     </div>

---------- WIDGET 2 ----------

                     <div class="widget2">
                            <h3 class="widget2-titulo">Pronosticos del dia</h3>
                            <ul class="lista-separada">
                                   <li class="item-clima">
                                          <span style="background-color: black;">15:00</span>
                                          <img src="/src/images/icono.png" class="icono2">
                                          <span style="background-color: black;">25 °C</span>
                                   </li>
                            </ul>
                     </div>


------------ WIDGET 3------------

                     <div class="widget3">
                            <h3 class="widget3-titulo">
                                   Condiciones de aire
                            </h3>
                            <div class="parametros-aire">
                                   <div class="widget3-item">
                                          <div class="parametro-titulo" style="background-color: rgb(57, 56, 106);">
                                                 Humedad
                                          </div>
                                          <div class="parametro-valor" style="background-color: black;">
                                                 20 °C
                                          </div>
                                   </div>
                                   <div class="widget3-item">
                                          <div class="parametro-titulo" style="background-color: rgb(57, 56, 106);">
                                                 Sensacion real
                                          </div>
                                          <div class="parametro-valor" style="background-color: black;">
                                                 20 °C
                                          </div>
                                   </div>
                                   <div class="widget3-item">
                                          <div class="parametro-titulo" style="background-color: rgb(57, 56, 106);">
                                                 Vientos
                                          </div>
                                          <div class="parametro-valor" style="background-color: black;">
                                                 20 °C
                                          </div>
                                   </div>
                                   <div class="widget3-item">
                                          <div class="parametro-titulo" style="background-color: rgb(57, 56, 106);">
                                                 Indice UV
                                          </div>
                                          <div class="parametro-valor" style="background-color: black;">
                                                 20 °C
                                          </div>
                                   </div>
                            </div>
                     </div>

----------------- WIDGET 4 --------------


                     <div class="widget4">
                            <h3 class="widget4-titulo" style="background-color: aqua;">
                                   Pronostico de los 5 dias siguientes
                            </h3>
                            <ul class="widget4-lista">
                                   <li class="widget4-item" style="background-color: brown;">
                                          <div class="w4-item-dia" style="background-color: black;">Lunes</div>
                                          <div class="w4-icon-y-titulo">
                                                 <img src="/src/images/icono.png" class="w4-item-icon">
                                                 <div class="w4-iconTitulo" style="background-color: black;">Dia soleado
                                                 </div>
                                          </div>
                                          <div style="background-color: blue;">12/12</div>
                                   </li>
                            </ul>
                     </div>

                     */
                    



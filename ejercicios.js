import usuarios from './usuarios.js';

//1
/*Obtener los usuarios activos**
Enunciado: Crear una función que devuelva todos los usuarios que estén activos (`activo: true`).
*/
const obtenerUsuariosActivos=(lista) =>{
    return lista.filter(usuario => {
        return usuario.activo ===true;
    });
};

const activos = obtenerUsuariosActivos(usuarios);

console.log("--- USUARIOS ACTIVOS ---");
console.table(activos);

//2
/*Listar nombres y ciudades**
**Enunciado:** Crear una función que devuelva un array con strings del tipo: "Nombre - Ciudad".
*/
const listarNombresYCiudades =(lista)=>{
    return lista.map(usuario =>{
     return `${usuario.nombre}-${usuario.domicilio.ciudad}`;
    });
};
const nombresCiudades = listarNombresYCiudades(usuarios);
console.log("--- NOMBRES Y CIUDADES ---");
console.log(nombresCiudades);

/* 3- Agrupar usuarios por ciudad**
**Enunciado:** Crear una función que agrupe los usuarios por ciudad. 
El resultado debe ser un objeto cuyas claves sean las ciudades 
y los valores arrays con los nombres de los usuarios que viven allí.*/

const agruparPorCiudad =(lista) =>{
    return lista.reduce ((acumulador,usuario) =>{
        const ciudad = usuario.domicilio.ciudad;
        const nombre = usuario.nombre;
        
        if(!acumulador[ciudad]){
            acumulador[ciudad] =[];
        }
        acumulador[ciudad].push(nombre);
        return acumulador;
        
    },{});

};

const grupos = agruparPorCiudad(usuarios);
console.log("--- USUARIOS POR CIUDAD ---");
console.log(grupos);

/*4. Calcular el promedio de edad de los usuarios activos**
**Enunciado:** Crear una función que calcule el promedio de edad de los usuarios que están activos.*/
const promedioEdadActivos =(lista) =>{
    const activos=lista.filter(u => u.activo===true);

    const sumaEdades =activos.reduce((total,usuario) =>{
        return total + usuario.edad;
    }, 0);


if (activos.length ===0) return 0;
return sumaEdades / activos.length;
};

const promedio = promedioEdadActivos(usuarios);
console.log("--- PROMEDIO DE EDAD (ACTIVOS) ---");
console.log(promedio.toFixed(2));
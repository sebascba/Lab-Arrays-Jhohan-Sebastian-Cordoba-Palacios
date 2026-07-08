let menu = [
    {nombre : "bandeja",
        precio : 15000, 
        categoria : "fuerte",
        diponible : true,
    },
    {nombre : "sancocho",
        precio : 9000, 
        categoria : "sopa",
        diponible : false,
    },
    {nombre : "limonada",
        precio : 5000, 
        categoria : "jugo",
        diponible : true,
    },
    {nombre : "torta",
        precio : 5000, 
        categoria : "postre",
        diponible : false,
    },
];

function mostraMenu(menu){
    menu.forEach(plato => {
        console.log(`plato: ${plato.nombre} vale ${plato.precio}`);
    });
}

mostraMenu(menu)

function soloDisponibles(menu){
    const platoDisponible = menu.filter(plato => plato.diponible === true);
    return platoDisponible
}

let platoDisponible = soloDisponibles(menu)
console.log(platoDisponible);

mostraMenu(platoDisponible);
mostraMenu(soloDisponibles(menu));

let pedido = [];

pedido.push(menu[0], menu[2], menu[3]);

console.log(`Su pedido contiene ${pedido}`);

pedido.pop();
console.log(`Su pedido ahora contiene ${pedido}`);
console.log("Su pedido ahora contiene", pedido);

function calcularCuenta(pedido){
    let total = 0;
    for(const elemento of pedido){
        
        total = elemento.precio + total;
    }
    let totalConIva = total + total*0.19; 
    return totalConIva
};

totalConIva = calcularCuenta(pedido)
console.log(`El valor total de tu pedido es ${totalConIva}`);

const prompt = require('prompt-sync')();

let menuNumerado = Number(prompt("tenemos: 1. bandeja, 2. sanchocho, 3. limonada, 4. torta: Elige una opcion numerica: "));

let pedido1 = [];

if(menuNumerado === 1){
    pedido1.push(menu[0]);
}else if(menuNumerado === 2){
    pedido1.push(menu[1]);
}else if(menuNumerado === 3){
    pedido1.push(menu[2]);
}else if(menuNumerado === 4){
    pedido1.push(menu[3]);
console.log(pedido1);
}

totalConIva = calcularCuenta(pedido1)

console.log(`El valor total de tu pedido es ${totalConIva}`);


function platosPorCategoria(menu, categoria) {
    const platosFiltrados = menu.filter(plato => plato.categoria === categoria);
    
    return platosFiltrados;
}

let jugos = platosPorCategoria(menu, "jugo");

console.log("Judos de el menú': ", jugos);

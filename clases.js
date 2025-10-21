// Clase Avión
class Avion {
    constructor(marca) { 
        this.marca = marca;
        console.log(`(Constructor) Se ha creado un avión de marca: ${this.marca}`);
    }

    mostrarmarca() { 
        return `Mi avión es marca: ${this.marca}`;
    }

    despegar() {
        return `El avión ${this.marca} está despegando`;
    }
}
const nuevoavion = new Avion("Toyota");


// Clase Cliente
class Cliente {
    constructor(nombre) { 
        this.nombre = nombre;
        console.log(`(Constructor) Se ha creado un cliente llamado: ${this.nombre}`);
    }

    mostrarnombre() { 
        return `Mi cliente se llama: ${this.nombre}`;
    }

    comprar() {
        return `${this.nombre} ha realizado una compra`;
    }
}
const nuevocliente = new Cliente("Ricardo Matheu");


// Clase Pelota
class Pelota {
    constructor(numero) { 
        this.numero = numero;
        console.log(`(Constructor) Se ha creado una pelota número: ${this.numero}`);
    }

    mostrarnumero() { 
        return `Mi pelota es número: ${this.numero}`;
    }

    rebotar() {
        return `La pelota número ${this.numero} está rebotando`;
    }
}
const nuevapelota = new Pelota(5);


// Clase Persona
class Persona {
    constructor(edad) { 
        this.edad = edad;
        console.log(`(Constructor) Se ha creado una persona de ${this.edad} años`);
    }

    mostraredad() { 
        return `Él tiene: ${this.edad} años`;
    }

    saludar() {
        return `Hola, tengo ${this.edad} años`;
    }
}
const nuevaedad = new Persona(19);


// Clase Proveedor
class Proveedor {
    constructor(empresa) { 
        this.empresa = empresa;
        console.log(`(Constructor) Se ha creado un proveedor de la empresa: ${this.empresa}`);
    }

    mostrarempresa() { 
        return `Mi proveedor es: ${this.empresa}`;
    }

    entregar() {
        return `El proveedor ${this.empresa} está entregando productos`;
    }
}
const nuevaempresa = new Proveedor("CocaCola");


const divResultados = document.getElementById("resultados");

divResultados.innerHTML = `
  <div class="tarjeta avion">
    <h2>Clase Avión</h2>
    <p>Atributo: ${nuevoavion.mostrarmarca()}</p>
    <p>Método: ${nuevoavion.despegar()}</p>
  </div>

  <div class="tarjeta cliente">
    <h2>Clase Cliente</h2>
    <p>Atributo: ${nuevocliente.mostrarnombre()}</p>
    <p>Método: ${nuevocliente.comprar()}</p>
  </div>

  <div class="tarjeta pelota">
    <h2>Clase Pelota</h2>
    <p>Atributo: ${nuevapelota.mostrarnumero()}</p>
    <p>Método: ${nuevapelota.rebotar()}</p>
  </div>

  <div class="tarjeta persona">
    <h2>Clase Persona</h2>
    <p>Atributo: ${nuevaedad.mostraredad()}</p>
    <p>Método: ${nuevaedad.saludar()}</p>
  </div>

  <div class="tarjeta proveedor">
    <h2>Clase Proveedor</h2>
    <p>Atributo: ${nuevaempresa.mostrarempresa()}</p>
    <p>Método: ${nuevaempresa.entregar()}</p>
  </div>
`;


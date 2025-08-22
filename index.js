import { select, input } from '@inquirer/prompts';

// -----------------------------
// Clases con atributos privados (#)
// -----------------------------
class Vehiculo {
    #marca;
    #modelo;
    #año;

    constructor(marca, modelo, año) {
        this.#marca = marca;
        this.#modelo = modelo;
        this.#año = año;
    }

    get marca() { return this.#marca; }
    set marca(marca) { this.#marca = marca; }

    get modelo() { return this.#modelo; }
    set modelo(modelo) { this.#modelo = modelo; }

    get año() { return this.#año; }
    set año(año) {
        if (año < 1886) throw new Error("El año no puede ser menor a 1886");
        this.#año = año;
    }

    describir() {
        return `Vehículo: ${this.#marca} ${this.#modelo} (${this.#año})`;
    }
}

class Carro extends Vehiculo {
    #puertas;

    constructor(marca, modelo, año, puertas) {
        super(marca, modelo, año);
        this.#puertas = puertas;
    }

    get puertas() { return this.#puertas; }
    set puertas(p) { this.#puertas = p; }

    describir() {
        return `Carro: ${this.marca} ${this.modelo} (${this.año}), Puertas: ${this.puertas}`;
    }
}

class Moto extends Vehiculo {
    #cilindrada;

    constructor(marca, modelo, año, cilindrada) {
        super(marca, modelo, año);
        this.#cilindrada = cilindrada;
    }

    get cilindrada() { return this.#cilindrada; }
    set cilindrada(c) { this.#cilindrada = c; }

    describir() {
        return `Moto: ${this.marca} ${this.modelo} (${this.año}), ${this.cilindrada}cc`;
    }
}

class Camion extends Vehiculo {
    #capacidadTon;

    constructor(marca, modelo, año, capacidadTon) {
        super(marca, modelo, año);
        this.#capacidadTon = capacidadTon;
    }

    get capacidadTon() { return this.#capacidadTon; }
    set capacidadTon(c) { this.#capacidadTon = c; }

    describir() {
        return `Camión: ${this.marca} ${this.modelo} (${this.año}), Capacidad: ${this.capacidadTon} Toneladas`;
    }
}

// -----------------------------
// Array de vehículos registrados
// -----------------------------
const vehiculos = [];

// -----------------------------
// Funciones del panel
// -----------------------------
async function registrarVehiculo() {
    const tipo = await select({
        message: '¿Qué tipo de vehículo deseas registrar?',
        choices: [
            { name: 'Carro', value: 'carro' },
            { name: 'Moto', value: 'moto' },
            { name: 'Camión', value: 'camion' }
        ]
    });

    const marca = await input({ message: 'Marca:' });
    const modelo = await input({ message: 'Modelo:' });
    const año = parseInt(await input({ message: 'Año:' }));

    let vehiculo;

    if (tipo === 'carro') {
        const puertas = parseInt(await input({ message: 'Número de puertas:' }));
        vehiculo = new Carro(marca, modelo, año, puertas);
    } else if (tipo === 'moto') {
        const cilindrada = parseInt(await input({ message: 'Cilindrada (cc):' }));
        vehiculo = new Moto(marca, modelo, año, cilindrada);
    } else if (tipo === 'camion') {
        const capacidadTon = parseInt(await input({ message: 'Capacidad en toneladas:' }));
        vehiculo = new Camion(marca, modelo, año, capacidadTon);
    }

    vehiculos.push(vehiculo);
    console.log('\n✅ Vehículo registrado con éxito:\n', vehiculo.describir(), '\n');
}

async function eliminarVehiculo() {
    if (vehiculos.length === 0) {
        console.log('\n⚠️ No hay vehículos registrados para eliminar.\n');
        return;
    }

    const opciones = vehiculos.map((v, i) => ({
        name: v.describir(),
        value: i
    }));

    const indice = await select({
        message: 'Selecciona el vehículo a eliminar:',
        choices: opciones
    });

    const eliminado = vehiculos.splice(indice, 1);
    console.log('\n🗑️ Vehículo eliminado:\n', eliminado[0].describir(), '\n');
}

function listarVehiculos() {
    if (vehiculos.length === 0) {
        console.log('\n📭 No hay vehículos registrados.\n');
    } else {
        console.log('\n📋 Lista de vehículos registrados:');
        vehiculos.forEach((v, i) => {
            console.log(`${i + 1}. ${v.describir()}`);
        });
        console.log();
    }
}

// -----------------------------
// Menú principal
// -----------------------------
async function panelAdmin() {
    let salir = false;

    while (!salir) {
        const opcion = await select({
            message: '📌 Panel de Administrador - Registraduría de Vehículos',
            choices: [
                { name: 'Registrar vehículo', value: 'registrar' },
                { name: 'Eliminar vehículo', value: 'eliminar' },
                { name: 'Listar vehículos', value: 'listar' },
                { name: 'Salir', value: 'salir' }
            ]
        });

        switch (opcion) {
            case 'registrar':
                await registrarVehiculo();
                break;
            case 'eliminar':
                await eliminarVehiculo();
                break;
            case 'listar':
                listarVehiculos();
                break;
            case 'salir':
                salir = true;
                console.log('\n👋 Saliendo del sistema...');
                break;
        }
    }
}

// Ejecutar panel
panelAdmin();

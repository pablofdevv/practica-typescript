// 1
let nombre: string = "pablo";
let edad: number = 22;
let activo: boolean = true;

console.log(`ejercicio 1 -> nombre: ${nombre}, edad: ${edad}, activo: ${activo}`);

// edad = "veintidos";

// 2
const precios: number[] = [12.5, 30, 8.99, 45];

function sumarPrecios(lista: number[]): number {
  return lista.reduce((acumulado, precio) => acumulado + precio, 0);
}

console.log(`ejercicio 2 -> suma de precios: ${sumarPrecios(precios)}`);

// 3
function presentar(nombreObligatorio: string, apellidoOpcional?: string): string {
  if (apellidoOpcional) {
    return `hola, ${nombreObligatorio} ${apellidoOpcional}`;
  }
  return `hola, ${nombreObligatorio}`;
}

console.log(`ejercicio 3 -> con apellido: ${presentar("ana", "perez")}`);
console.log(`ejercicio 3 -> sin apellido: ${presentar("ana")}`);

// 4
function calcularDescuento(precio: number, porcentaje: number): number {
  return precio - (precio * porcentaje) / 100;
}

console.log(`ejercicio 4 -> descuento aplicado (100, 20%): ${calcularDescuento(100, 20)}`);

// 5
function mostrarId(identificador: string | number): void {
  if (typeof identificador === "string") {
    console.log(`ejercicio 5 -> id (texto): ${identificador.toUpperCase()}`);
  } else {
    console.log(`ejercicio 5 -> id (numero): ${identificador.toFixed(2)}`);
  }
}

mostrarId("usr-25");
mostrarId(25);

// 6
type Producto = {
  nombre: string;
  precio: number;
  descripcion?: string;
};

const productoConDescripcion: Producto = {
  nombre: "teclado mecanico",
  precio: 65,
  descripcion: "teclado rgb con switches mecanicos"
};

const productoSinDescripcion: Producto = {
  nombre: "alfombrilla",
  precio: 15
};

// 7
function mostrarProducto(producto: Producto): string {
  return `${producto.nombre}: ${producto.precio} euros`;
}

console.log(`ejercicio 7 -> producto 1: ${mostrarProducto(productoConDescripcion)}`);
console.log(`ejercicio 7 -> producto 2: ${mostrarProducto(productoSinDescripcion)}`);

// 8
type EstadoTarea = "pendiente" | "en-proceso" | "completada";

let estado: EstadoTarea = "pendiente";
console.log(`ejercicio 8 -> estado inicial: ${estado}`);

// estado = "cancelada";

// 9
interface Persona {
  nombre: string;
  edad: number;
  ciudad?: string;
}

const personaConCiudad: Persona = {
  nombre: "carlos",
  edad: 28,
  ciudad: "valencia"
};

const personaSinCiudad: Persona = {
  nombre: "lucia",
  edad: 24
};

function mostrarInformacionPersona(persona: Persona): void {
  const ciudadDetalle = persona.ciudad ? `, ciudad: ${persona.ciudad}` : "";
  console.log(`ejercicio 9 -> nombre: ${persona.nombre}, edad: ${persona.edad}${ciudadDetalle}`);
}

mostrarInformacionPersona(personaConCiudad);
mostrarInformacionPersona(personaSinCiudad);

// 10
interface Libro {
  titulo: string;
  autor: string;
  paginas: number;
  disponible: boolean;
}

const catalogoLibros: Libro[] = [
  { titulo: "don quijote de la mancha", autor: "miguel de cervantes", paginas: 863, disponible: true },
  { titulo: "cien anos de soledad", autor: "gabriel garcia marquez", paginas: 417, disponible: false },
  { titulo: "1984", autor: "george orwell", paginas: 328, disponible: true }
];

function estaDisponible(libro: Libro): boolean {
  return libro.disponible;
}

const librosDisponibles = catalogoLibros.filter(estaDisponible);

console.log("ejercicio 10 -> libros disponibles:");
librosDisponibles.forEach((libro) => {
  console.log(`  - "${libro.titulo}" de ${libro.autor} (${libro.paginas} pags.)`);
});

// 11
function buscarUsuario(id: number): string | undefined {
  if (id === 1) {
    return "ana";
  }
  return undefined;
}

const usuarioExistente = buscarUsuario(1);
if (usuarioExistente !== undefined) {
  console.log(`ejercicio 11 -> usuario encontrado en mayusculas: ${usuarioExistente.toUpperCase()}`);
} else {
  console.log("ejercicio 11 -> usuario no encontrado");
}

const usuarioInexistente = buscarUsuario(5);
if (usuarioInexistente !== undefined) {
  console.log(`ejercicio 11 -> usuario encontrado en mayusculas: ${usuarioInexistente.toUpperCase()}`);
} else {
  console.log("ejercicio 11 -> usuario con id 5 no existe (undefined verificado de forma segura)");
}

// 12
let dato: unknown = "texto inicial desconocido";

if (typeof dato === "string") {
  console.log(`ejercicio 12 -> dato (string verificado): ${dato.toUpperCase()}`);
}

dato = 99.95;

if (typeof dato === "string") {
  console.log(`ejercicio 12 -> dato como string: ${dato.toUpperCase()}`);
} else if (typeof dato === "number") {
  console.log(`ejercicio 12 -> dato seguro como number: ${dato.toFixed(2)}`);
}

// 13
type Usuario = {
  id: number;
  nombre: string;
  email: string;
  edad: number;
};

const cambios: Partial<Usuario> = {
  email: "pablo.nuevo@email.com"
};

const resumen: Pick<Usuario, "id" | "nombre"> = {
  id: 101,
  nombre: "pablo flores"
};

console.log("ejercicio 13 -> cambios parciales (partial):", cambios);
console.log("ejercicio 13 -> resumen de usuario (pick):", resumen);

// 14
type UsuarioPublico = Omit<Usuario, "email">;

const usuarioPublico: UsuarioPublico = {
  id: 101,
  nombre: "pablo flores",
  edad: 22
};

console.log("ejercicio 14 -> usuario publico (omit email):", usuarioPublico);

// 15
interface Configuracion {
  tema?: string;
  idioma?: string;
}

const configuracionCompleta: Required<Configuracion> = {
  tema: "dark",
  idioma: "es"
};

const usuarioSoloLectura: Readonly<Usuario> = {
  id: 202,
  nombre: "elena",
  email: "elena@empresa.com",
  edad: 29
};

console.log("ejercicio 15 -> configuracion obligatoria (required):", configuracionCompleta);
console.log("ejercicio 15 -> usuario de solo lectura (readonly):", usuarioSoloLectura);

// usuarioSoloLectura.nombre = "elena gomez";

// 16
class CuentaBancaria {
  private saldo: number;

  constructor(saldoInicial: number) {
    this.saldo = saldoInicial > 0 ? saldoInicial : 0;
  }

  public ingresar(cantidad: number): void {
    if (cantidad > 0) {
      this.saldo += cantidad;
      console.log(`ingreso de ${cantidad} euros realizado.`);
    } else {
      console.log("la cantidad a ingresar debe ser mayor que cero.");
    }
  }

  public consultarSaldo(): number {
    return this.saldo;
  }
}

const miCuenta = new CuentaBancaria(150);
console.log(`ejercicio 16 -> saldo inicial: ${miCuenta.consultarSaldo()} euros`);
miCuenta.ingresar(75);
console.log(`ejercicio 16 -> saldo tras ingreso: ${miCuenta.consultarSaldo()} euros`);

// 17
interface Reproducible {
  reproducir(): void;
}

class Cancion implements Reproducible {
  constructor(private titulo: string, private artista: string) {}

  public reproducir(): void {
    console.log(`ejercicio 17 -> reproduciendo cancion: "${this.titulo}" de ${this.artista}`);
  }
}

class Video implements Reproducible {
  constructor(private titulo: string, private resolucion: string) {}

  public reproducir(): void {
    console.log(`ejercicio 17 -> reproduciendo video: "${this.titulo}" en calidad ${this.resolucion}`);
  }
}

const elementosReproducibles: Reproducible[] = [
  new Cancion("bohemian rhapsody", "queen"),
  new Video("documental deep learning", "4k")
];

elementosReproducibles.forEach((elemento) => elemento.reproducir());

// 18
enum EstadoPedido {
  Pendiente = "PENDIENTE",
  Enviado = "ENVIADO",
  Entregado = "ENTREGADO"
}

function procesarEstadoPedido(estadoPedido: EstadoPedido): string {
  switch (estadoPedido) {
    case EstadoPedido.Pendiente:
      return "el pedido esta en almacen pendiente de preparacion.";
    case EstadoPedido.Enviado:
      return "el pedido ya esta en camino a su direccion.";
    case EstadoPedido.Entregado:
      return "el pedido ha sido entregado satisfactoriamente.";
  }
}

console.log(`ejercicio 18 -> ${procesarEstadoPedido(EstadoPedido.Pendiente)}`);
console.log(`ejercicio 18 -> ${procesarEstadoPedido(EstadoPedido.Enviado)}`);
console.log(`ejercicio 18 -> ${procesarEstadoPedido(EstadoPedido.Entregado)}`);

// 19
function primero<T>(elementos: T[]): T | undefined {
  if (elementos.length === 0) {
    return undefined;
  }
  return elementos[0];
}

const listaNumeros: number[] = [10, 20, 30, 40];
const listaTextos: string[] = ["typescript", "javascript", "python"];
const listaVacia: boolean[] = [];

console.log(`ejercicio 19 -> primer numero: ${primero(listaNumeros)}`);
console.log(`ejercicio 19 -> primer texto: ${primero(listaTextos)}`);
console.log(`ejercicio 19 -> lista vacia: ${primero(listaVacia)}`);

// 20
type Puntuaciones = Record<string, number>;

const puntuacionesAlumnos: Puntuaciones = {
  pablo: 9.8,
  sara: 8.5,
  mateo: 9.2,
  lucia: 7.9
};

async function obtenerMensaje(puntuaciones: Puntuaciones): Promise<string> {
  const entradas = Object.entries(puntuaciones);

  if (entradas.length === 0) {
    return "no hay puntuaciones disponibles.";
  }

  let mejorAlumno = entradas[0][0];
  let mejorNota = entradas[0][1];

  for (const [alumno, nota] of entradas) {
    if (nota > mejorNota) {
      mejorNota = nota;
      mejorAlumno = alumno;
    }
  }

  return `el alumno con la puntuacion mas alta es ${mejorAlumno} con una nota de ${mejorNota}.`;
}

obtenerMensaje(puntuacionesAlumnos).then((mensaje) => {
  console.log(`ejercicio 20 -> ${mensaje}`);
});

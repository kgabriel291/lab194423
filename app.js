const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let tareas = [];
let id = 1;

const categoriasValidas = ["estudio", "trabajo", "personal"];

function agregarTarea() {
  rl.question("Titulo: ", (titulo) => {
    rl.question("Descripcion: ", (descripcion) => {
      rl.question("Categoria (Estudio/Trabajo/Personal): ", (categoria) => {

        if (!categoriasValidas.includes(categoria.toLowerCase())) {
          console.log("Categoria invalida");
          return menu();
        }

        const nuevaTarea = {
          id: id++,
          titulo,
          descripcion,
          categoria: categoria.toLowerCase(),
          completado: false
        };

        tareas.push(nuevaTarea);
        console.log("Tarea agregada");
        menu();
      });
    });
  });
}

function mostrarTareas() {
  console.log("\nLista de tareas");

  if (tareas.length === 0) {
    console.log("No hay tareas");
  } else {
    tareas.forEach(t => {
      const estado = t.completado ? "Completada" : "Pendiente";
      console.log(`${t.id}. ${t.titulo} - ${t.descripcion} - ${t.categoria} - ${estado}`);
    });
  }

  menu();
}

function completarTarea() {
  rl.question("ID de la tarea: ", (num) => {

    const tarea = tareas.find(t => t.id == num);

    if (!tarea) {
      console.log("No se encontro la tarea");
    } else if (tarea.completado) {
      console.log("La tarea ya esta completada");
    } else {
      tarea.completado = true;
      console.log("Tarea completada");
    }

    menu();
  });
}

function verPorCategoria() {
  rl.question("Categoria: ", (cat) => {

    const filtradas = tareas.filter(
      t => t.categoria === cat.toLowerCase()
    );

    if (filtradas.length === 0) {
      console.log("No hay tareas en esa categoria");
    } else {
      filtradas.forEach(t => {
        console.log(`${t.id}. ${t.titulo}`);
      });
    }

    menu();
  });
}

function menu() {
  console.log(`
1. Agregar tarea
2. Ver tareas
3. Completar tarea
4. Ver por categoria
5. Salir
`);

  rl.question("Opcion: ", (op) => {

    switch (op) {
      case "1":
        agregarTarea();
        break;
      case "2":
        mostrarTareas();
        break;
      case "3":
        completarTarea();
        break;
      case "4":
        verPorCategoria();
        break;
      case "5":
        rl.close();
        break;
      default:
        console.log("Opcion invalida");
        menu();
    }
  });
}

menu();

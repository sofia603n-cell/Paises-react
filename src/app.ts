//orden de importacion de modulos
//1. Todo lo que instalaron
//con npm install
import chalk from "chalk"
//2. Todo lo que crearon ustedes
import { paises } from "./data/Paises.lista.js"
import type { Pais } from "./interfaces/Pais.interface.js"

//recorrer paises
paises.forEach((pais: Pais) => {
    console.log(
        chalk.bold.white.bgBlue(` ${pais.nombre.toUpperCase()} `)
    );
    // Datos generales
    console.log(
        chalk.cyan.bold(` Capital: ${pais.capital}`)
    );
    console.log(
        chalk.white.bold(` Moneda: ${pais.moneda}`)
    );
    // Datos geográficos
    console.log(chalk.bgGreen.black(" DATOS GEOGRÁFICOS"));

    console.log(
        chalk.green(` Área: ${pais.datosGeograficos.area.toLocaleString()} km²`)
    );

    console.log(
        chalk.blue(` Población: ${pais.datosGeograficos.poblacion.toLocaleString()} habitantes`)
    );
    console.log(
        chalk.yellow(` Densidad: ${pais.datosGeograficos.densidad} habitantes/km²`)
    );
    // Datos económicos
    console.log(chalk.bgMagenta.white(" DATOS ECONÓMICOS"));

    console.log(
        chalk.yellow.bold("| Ingreso Per Cápita | ") +
        chalk.green.bold("PIB | ") +
        chalk.magenta.bold("Gini |")
    );
    console.log(
        chalk.yellow(`| ${pais.datosEconomicos.perCapita.padEnd(20)}`) +
        chalk.green(`| ${pais.datosEconomicos.pib.padEnd(20)}`) +
        chalk.magenta(`| ${pais.datosEconomicos.gini.toString().padEnd(6)} |`)
    );

    console.log(chalk.cyan("=".repeat(65)));
});

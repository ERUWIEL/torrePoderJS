/** funcion que crea una torre
 * @param {number} num - altura de la torre
 * @param {string} type - caracter de relleno
 */
function createPowerTower(num, type) {
    // validacion de datos de entrada
    if (typeof num !== "number" || typeof type !== "string") {
        return "Error: tipo de dato de los parámetros inválido.";
    }
    if (num < 1 || num > 100 || type.trim().length === 0) {
        return "Error: valor de parámetros inválidos.";
    }

    // creacion de la torre
    const char = type.trim()[0];
    let tower = "";

    for (let i = 0; i < num; i++) {
        let underscores = "_".repeat(num - i - 1);
        let energy = char.repeat(2 * i + 1);

        tower += underscores + energy + underscores + "\n";
    }

    // detalles finales
    tower += createTowerBase(num);
    return tower;
}

/** funcion que genera la base de la torre
 * @param {number} num - altura maxima de la torre
 */
function createTowerBase(num) {
    const underscores = "_".repeat(num - 1);
    const baseLine = underscores + "#" + underscores;

    return baseLine + "\n" + baseLine;
}

// pruebas
const torre = createPowerTower(8, "*");
console.log(torre);
const express = require('express');
const router = express.Router();

const archiMaq =  require("../maquina.json");
const maquina = archiMaq.Maquina; // Para acceder directo
//
const string_decoder = require("node:string_decoder");

router.get("/nombre", f_nombre);
router.get("/inventario", f_inventario);
router.get("/pagos", f_mPago);
router.get("/monedas", f_monedas);

router.post("/inventario", f_nuevoProducto);
router.patch("/pagos/:modoPago", f_desHabilitar);

router.delete("/inventario/", f_eliminarProd);

function f_nombre (req, res) {
    console.log("-- Nombre --" + maquina.Nombre);
    res.status(200).json({"Nombre": maquina.Nombre});
}
function f_inventario (req, res) {
    console.log("[ Inventario ] " + maquina.Inventario);
    res.status(200).json({"Inventario": maquina.Inventario});
}
function f_mPago(req,res) {
    let pagos = maquina.Configuracion.pago;
    let pagosH = {};

    for (let modoPago in pagos) {
        if(pagos[modoPago].Habilitado) {
            pagosH[modoPago] = pagos[modoPago];
        }
    }
    console.log("-- PAGOS HABILITADOS --");
    console.log(pagosH);
    res.status(200).json(pagosH);
}

function f_monedas (req, res) {
    let monedas = maquina.Configuracion.pago.efectivo.monedas_aceptadas
    console.log("-- MONEDAS --");
    if(maquina.Configuracion.pago.efectivo.Habilitado) {
        for (let m in monedas) {
            console.log(monedas[m]);
        }
    }
    res.status(200).json(monedas);
    //res.status(200).json({Moneditas: maquina.Configuracion.pago.efectivo.monedas_aceptadas});
}

function f_nuevoProducto (req, res) {
    console.log("-- NuevoProducto --");
    let nuevoProd = req.body;   // recibir nuevo
    console.log(nuevoProd);
    maquina.Inventario.push(nuevoProd); // Como es Array[] = push()
    res.status(200).json({mensaje: "Producto agregado"});
}

function f_desHabilitar (req, res) {
    console.log("-- Habilitar o Deshabilitar --");
    let met = req.params.modoPago;   // Recoger el parametro
    let hab = req.body.Habilitado;  // Hacemos el cambio en body postman

    console.log(met + ": " + hab);

    maquina.Configuracion.pago[met].Habilitado = hab;
    res.status(200).json({mensaje: met});
}

function f_eliminarProd(req,res) {
    let codigo = req.body.codigo;

    for (let i in maquina.Inventario) {
        // Buscar el codigo en la parte de Inventarios
        if (maquina.Inventario[i].producto.codigo == codigo) {
            //maquina.Inventario[i].producto.delete
            maquina.Inventario.splice(i, 1);
        }
    }
    console.log(maquina.Inventario);
    res.status(200).json({mensaje: "Eliminado :)"});
}

module.exports = router;
const express = require("express");
const app = express();
const port = 3000;
const cors = require('cors');

//const rutaProductos = require('./Routes/productosRutas');
const rutaMaquina = require("./Routes/maquinaRutas");

app.listen(port, () => {
    console.log('Servidor escuchando en http://localhost:${port}');
});

app.use(express.json());

app.use(cors());

//app.use("/productos", rutaProductos); // esto es del ejemplo
app.use("/maquina", rutaMaquina);

app.use(express.static('vista'));   // Archivos Estaticos
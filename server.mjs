import express from 'express';
import { obtenerSuperHeroePorIdController, buscarSuperheroesPorAtributoController, obtenerSuperheroesMayoresDe30Controller } from './Controllers/superHeroesController.mjs';

const app = express();
const PORT = 3005;

app.get('/superheroes/id/:id', obtenerSuperHeroePorIdController);
app.get('/superheroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);
app.get('/superheroes/mas30', obtenerSuperheroesMayoresDe30Controller);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
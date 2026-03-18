import { obtenerSuperHeroesMayoresDe30 } from "../Services/superHeroesServices.mjs";

import { obtenerSuperHeroePorId, buscarSuperHeroesPorAtributo, obtenerSuperHeroesMayoresDe30 } from '../Services/superHeroesServices.mjs';
import { renderizarSuperheroe, renderizarListaSuperheroes } from '../Views/responseView.mjs';

export function obtenerSuperHeroePorIdController(req, res) {
    const { id } = req.params;
    const superheroe = obtenerSuperHeroePorId(parseInt(id));
    if (superheroe) {
    res.send(renderizarSuperheroe(superheroe));
    } else {
    res.status(404).send({ mensaje: "Superhéroe no encontrado" });
    }
}

export function buscarSuperheroesPorAtributoController(req, res) {
    const { atributo, valor } = req.params;
    const superheroes = buscarSuperHeroesPorAtributo(atributo, valor);
    if (superheroes.length > 0) {
        res.send(renderizarListaSuperheroes(superheroes));
    } else {
        res.status(404).send({ mensaje: "No se encontraron superhéroes con ese atributo" });
    }
}

export function obtenerSuperheroesMayoresDe30Controller(req, res) {
    const superheroes = obtenerSuperHeroesMayoresDe30();
    if (superheroes.length > 0) {
        res.send(renderizarListaSuperheroes(superheroes));
    } else {
        res.status(404).send({ mensaje: "No se encontraron superhéroes mayores de 30 años" });
    }
}



import SuperHeroesRepository from './Repository/superHeroesRepository.mjs'; ;

const repository = new SuperHeroesRepository();

export function obtenerSuperHeroePorId(id) {
    const superheroes = repository.obtenerTodos();
    return superheroes.find(hero => hero.id === id);
}

export function buscarSuperHeroesPorAtributo(atributo, valor) {
    const superheroes = repository.obtenerTodos();
    return superheroes.filter(hero =>
        String(hero[atributo]).toLowerCase().includes(valor.toLowerCase())
    );
}

export function obtenerSuperHeroesMayoresDe30() {
    const superheroes = repository.obtenerTodos();
    return superheroes.filter(hero =>
        hero.edad > 38 && hero.planetaOrigen === 'Tierra' && hero.poder.length >= 2
    );
}


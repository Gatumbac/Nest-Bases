export const pokemonIds = [1, 2, 3, 4, 5];

// export const pokemon = {
//   id: 1,
//   name: 'Bulbasur'
// }

interface Pokemon {
  id: number,
  name: string,
  age?: number // -> optional property
}

export const bulbasur: Pokemon  = {
  id: 1,
  name: 'Bulbasur'
}

export const charmander: Pokemon  = {
  id: 1,
  name: 'Bulbasur'
}

export const pokemons: Pokemon[] = [];

pokemons.push(bulbasur, charmander);

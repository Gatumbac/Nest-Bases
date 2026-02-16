import axios from 'axios';
import type { Move, PokeApiResponse } from '../interfaces/pokeapi-response.interface';

export class Pokemon {
  public readonly id: number;
  public name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  get imageUrl(): string {
    return `https://pokemon.com/${this.id}.jpg`;
  }

  scream() {
    console.log(`${this.name.toUpperCase()} !!!`);
  }

  speak() {
    console.log(`${this.name}, ${this.name}`);
  }

  async getMoves(): Promise<Move[]> {
    const { data } = await axios.get<PokeApiResponse>('https://pokeapi.co/api/v2/pokemon/charmander');
    console.log(data.moves[0].move.name);
    return data.moves;
  }
}


export const charmander = new Pokemon(1, 'charmander');

const imageUrl = charmander.imageUrl;
console.log(imageUrl);
charmander.speak();
charmander.scream();
charmander.getMoves();

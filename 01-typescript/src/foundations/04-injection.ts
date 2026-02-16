import type { Move, PokeApiResponse } from '../interfaces/pokeapi-response.interface';
import { PokeApiAdapter, type HttpAdapter } from '../api/pokeApi.adapter';

export class Pokemon {
  public readonly id: number;
  private readonly http: HttpAdapter;
  public name: string;

  constructor(id: number, name: string, http: HttpAdapter) {
    this.id = id;
    this.name = name;
    this.http = http;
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
    const data = await this.http.get<PokeApiResponse>('https://pokeapi.co/api/v2/pokemon/charmander');
    console.log(data.moves);
    return data.moves;
  }
}

const pokeApi = new PokeApiAdapter();
export const charmander = new Pokemon(1, 'charmander', pokeApi);

const imageUrl = charmander.imageUrl;
console.log(imageUrl);
charmander.speak();
charmander.scream();
charmander.getMoves();

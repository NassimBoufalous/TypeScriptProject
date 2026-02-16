import { Chanson } from "./Types";

export class Playlist {
  public nom: string;
  private titres: Chanson[] = [];

  constructor(nom: string) {
    this.nom = nom;
  }

  ajouter(chanson: Chanson): void {
    this.titres.push(chanson);
  }

  retirer(index: number): void {
    this.titres.splice(index, 1);
  }

  obtenirDureeTotale(): number {
    return this.titres.reduce((total, c) => total + c.duree, 0);
  }

  jouerAleatoire(): void {
    if (this.titres.length === 0) {
      console.log("Playlist vide");
      return;
    }
    const random = Math.floor(Math.random() * this.titres.length);
    console.log("Lecture :", this.titres[random].titre);
  }

  filtrerParStyle(style: string): Chanson[] {
    return this.titres.filter(c => c.style === style);
  }
}

import { Chanson } from "./Types";
export declare class Playlist {
    nom: string;
    private titres;
    constructor(nom: string);
    ajouter(chanson: Chanson): void;
    retirer(index: number): void;
    obtenirDureeTotale(): number;
    jouerAleatoire(): void;
    filtrerParStyle(style: string): Chanson[];
}
//# sourceMappingURL=Playlist.d.ts.map
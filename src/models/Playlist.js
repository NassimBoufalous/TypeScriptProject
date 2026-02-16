"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Playlist = void 0;
const Types_1 = require("./Types");
class Playlist {
    nom;
    titres = [];
    constructor(nom) {
        this.nom = nom;
    }
    ajouter(chanson) {
        this.titres.push(chanson);
    }
    retirer(index) {
        this.titres.splice(index, 1);
    }
    obtenirDureeTotale() {
        return this.titres.reduce((total, c) => total + c.duree, 0);
    }
    jouerAleatoire() {
        if (this.titres.length === 0) {
            console.log("Playlist vide");
            return;
        }
        const random = Math.floor(Math.random() * this.titres.length);
        console.log("Lecture :", this.titres[random].titre);
    }
    filtrerParStyle(style) {
        return this.titres.filter(c => c.style === style);
    }
}
exports.Playlist = Playlist;
//# sourceMappingURL=Playlist.js.map
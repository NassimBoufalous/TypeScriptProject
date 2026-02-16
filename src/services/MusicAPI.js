"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rechercherTitres = rechercherTitres;
const Types_1 = require("../models/Types");
async function rechercherTitres(requete) {
    console.log("Recherche en cours sur le serveur...");
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (requete === "") {
                reject(new Error("Recherche vide interdite"));
                return;
            }
            const resultats = [
                {
                    titre: "One More Time",
                    artiste: "Daft Punk",
                    duree: 320,
                    style: Types_1.StyleMusical.ELECTRO
                },
                {
                    titre: "Harder Better Faster Stronger",
                    artiste: "Daft Punk",
                    duree: 224,
                    style: Types_1.StyleMusical.ELECTRO
                }
            ];
            resolve(resultats);
        }, 2000);
    });
}
//# sourceMappingURL=MusicAPI.js.map
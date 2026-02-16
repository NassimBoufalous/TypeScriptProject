"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Playlist_1 = require("./models/Playlist");
const MusicAPI_1 = require("./services/MusicAPI");
function formaterDuree(sec) {
    const minutes = Math.floor(sec / 60);
    const secondes = sec % 60;
    return `${minutes}m ${secondes.toString().padStart(2, "0")}s`;
}
async function main() {
    const playlist = new Playlist_1.Playlist("Mes Favoris 2025");
    try {
        const chansons = await (0, MusicAPI_1.rechercherTitres)("Daft Punk");
        chansons.forEach(c => playlist.ajouter(c));
        console.log("Playlist mise à jour !");
    }
    catch (err) {
        console.error(err);
    }
    const duree = playlist.obtenirDureeTotale();
    console.log("Durée totale :", formaterDuree(duree));
    try {
        await (0, MusicAPI_1.rechercherTitres)("");
    }
    catch (err) {
        console.error("Erreur capturée :", err.message);
    }
    playlist.jouerAleatoire();
}
main();
//# sourceMappingURL=index.js.map
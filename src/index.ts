import { Playlist } from "./models/Playlist";
import { rechercherTitres } from "./services/MusicAPI";

function formaterDuree(sec: number): string {
  const minutes = Math.floor(sec / 60);
  const secondes = sec % 60;
  return `${minutes}m ${secondes.toString().padStart(2, "0")}s`;
}

async function main() {
  const playlist = new Playlist("Mes Favoris 2025");

  try {
    const chansons = await rechercherTitres("Daft Punk");
    chansons.forEach(c => playlist.ajouter(c));
    console.log("Playlist mise à jour !");
  } catch (err) {
    console.error(err);
  }

  const duree = playlist.obtenirDureeTotale();
  console.log("Durée totale :", formaterDuree(duree));

  try {
    await rechercherTitres("");
  } catch (err) {
    console.error("Erreur capturée :", err.message);
  }

  playlist.jouerAleatoire();
}

main();

import { Chanson, StyleMusical } from "../models/Types";

export async function rechercherTitres(requete: string): Promise<Chanson[]> {
  console.log("Recherche en cours sur le serveur...");

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (requete === "") {
        reject(new Error("Recherche vide interdite"));
        return;
      }

      const resultats: Chanson[] = [
        {
          titre: "One More Time",
          artiste: "Daft Punk",
          duree: 320,
          style: StyleMusical.ELECTRO
        },
        {
          titre: "Harder Better Faster Stronger",
          artiste: "Daft Punk",
          duree: 224,
          style: StyleMusical.ELECTRO
        }
      ];

      resolve(resultats);
    }, 2000);
  });
}

// @ts-nocheck

let action = 0;
let taches = JSON.parse(localStorage.getItem("taches")) || [];

function ajouterTache() {
  const tache = prompt("Quelle tache souhaitez-vous ajouter ? ");
  if (tache === null || tache === "") {
    alert("Veuillez entrer une tache valide");
  } else {
    taches.push(tache);
    localStorage.setItem("taches", JSON.stringify(taches));
    alert(`La tache ${tache} a bien ete ajoutée`);
  }
}

function afficherTaches() {
  if (taches.length === 0) {
    alert("Aucune tache enregistrée");
    return;
  }

  let message = "=== LISTE DES TACHES ===\n";

  taches.forEach((t, i) => {
    message += `${i + 1}. ${t}\n`;
  });

  alert(message);
}

function supprimerTache() {
  const option = prompt(
    "Souhaiter vous supprimer une tache ou toutes les taches ? (1 ou 2) : "
  );
  if (
    Number.isNaN(Number(option)) ||
    (Number(option) !== 1 && Number(option) !== 2)
  ) {
    alert("Veuillez entrer un nombre valide (1 ou 2)");
  } else {
    if (Number(option) === 1) {
      const tache = prompt("Quelle tache souhaitez-vous supprimer ? ");
      if (tache === null || tache === "") {
        alert("Veuillez entrer une tache valide");
      } else {
        const index = taches.indexOf(tache);
        if (index === -1) {
          alert("La tache n'existe pas");
        } else {
          taches.splice(index, 1);
          localStorage.setItem("taches", JSON.stringify(taches));
          alert(`La tache ${tache} a bien ete supprimée`);
        }
      }
    } else {
      taches = [];
      localStorage.setItem("taches", JSON.stringify(taches));
      alert("Toutes les taches ont bien ete supprimées");
    }
  }
}

function Quitter() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

while (action !== 4) {
  const tempAction = prompt(`=== TO-DO LIST ===
1. Ajouter tâche
2. Voir tâches 
3. Supprimer tâche
4. Quitter
  
Quelle action souhaitez-vous effectuer ? (1, 2, 3 ou 4) : `);
  if (
    Number.isNaN(tempAction) ||
    (Number(tempAction) !== 1 &&
      Number(tempAction) !== 2 &&
      Number(tempAction) !== 3 &&
      Number(tempAction) !== 4)
  ) {
    alert("Veillez entrer un nombre valide (1, 2, 3 ou 4)");
  } else {
    action = Number(tempAction);
    switch (action) {
      case 1:
        ajouterTache();
        break;

      case 2:
        afficherTaches();
        break;

      case 3:
        supprimerTache();
        break;

      case 4:
        Quitter();
        break;

      default:
        alert("Veuillez entrer un nombre valide (1, 2, 3 ou 4)");
        break;
    }
  }
}

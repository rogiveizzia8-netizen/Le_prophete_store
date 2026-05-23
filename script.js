let panier = [];
let total = 0;

function ajouterAuPanier(nom, prix) {
    panier.push({ nom, prix });
    total += prix;
    afficherPanier();
}

function afficherPanier() {
    const liste = document.getElementById("listePanier");
    const totalSpan = document.getElementById("total");

    liste.innerHTML = "";

    panier.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.nom + " - " + item.prix + " $";
        liste.appendChild(li);
    });

    totalSpan.textContent = total;
}
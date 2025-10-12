const products = [
{
id: 1, nom:"HUILE PARFUMEE" ,
PRIX: 20000, 
image:"./images/huile-parfumee.jpg",
description: "Une huile parfumée luxueuse pour une expérience sensorielle unique",
details:"Détails:Taille: 100ml, Ingrédients: Huiles essentielles naturelles, Utilisation: Appliquer sur la peau pour une hydratation et un parfum durable.",
detailsURL:"./details/huile-parfumee.html"
},
 {
id: 2, 
nom:"HUILE SENSORIELLE" ,
PRIX: 25000,  
image:"./images/huile-sensorielle.jpg",
description: "Une huile légère et rafraîchissante pour une sensation de bien-être",
details:"Détails:Taille: 120ml, Ingrédients: Huiles végétales et extraits botaniques, Utilisation: Appliquer sur le corps pour une hydratation et une sensation de fraîcheur.",
detailsURL:"./details/huile-sensorielle.html"
 },
    {
id: 3,
nom:"HUILE Fraicheur" ,
PRIX: 12000, 
image:"./images/huile-fraicheur.jpg",
description: "Un parfum léger et vivifiant, idéal pour l'été.",
details:"Détails:Taille: 80ml, Ingrédients: Huiles essentielles d'agrumes et de menthe, Utilisation: Appliquer sur la peau pour une sensation de fraîcheur et un parfum subtil.",
detailsURL:"./details/huile-fraicheur.html"
 },
    {
id: 4,
nom:"HUILE DE LUXE" , 
PRIX: 18000, 
image:"./images/huile-naturelle.jpg",
description: "Une huile riche et opulente pour une expérience de luxe ultime.",
details:"Détails:Taille: 150ml, Ingrédients: Huiles précieuses et extraits rares, Utilisation: Appliquer sur le corps pour une hydratation intense et un parfum sophistiqué.",
detailsURL:"./details/huile-de-luxe.html"
 },
    {
id: 5, 
nom:"Parfum Luxe" , 
PRIX: 25000 , 
image:"./images/parfum-luxe.jpg",
description: "Un parfum sophistiqué et élégant pour les occasions spéciales.",
details:"Détails:Taille: 50ml, Ingrédients: Mélange complexe de notes florales et boisées, Utilisation: Vaporiser sur la peau pour une fragrance durable et captivante.",
detailsURL:"./details/parfum-luxe.html"
 },
    {
id: 6, 
nom:"Parfum Nuit" , 
PRIX: 20000 , 
image:"./images/parfum-sensuel.jpg",
description: "Un parfum doux et floral, parfait pour les soirées.",
details:"Détails:Taille: 60ml, Ingrédients: Notes de jasmin, de rose et de vanille, Utilisation: Vaporiser sur la peau pour une fragrance romantique et envoûtante.",
detailsURL:"./details/parfum-nuit.html"
 },
    {
id: 7, 
nom:"Parfum OUD" , 
PRIX: 30000, 
image:"./images/parfum-oud.jpg",
description: "Un parfum oriental riche, idéal pour les amateurs de senteurs intenses.",
details:"Détails:Taille: 70ml, Ingrédients: Bois d'oud, ambre et épices, Utilisation: Vaporiser sur la peau pour une fragrance profonde et mystérieuse.",
detailsURL:"./details/parfum-oud.html"
},
    {
id: 8, 
nom:"Parfum Frais" , 
PRIX: 15000 , 
image:"./images/parfum-frais.jpg",
description: "Un parfum léger et rafraîchissant, parfait pour le quotidien.",
details:"Détails:Taille: 55ml, Ingrédients: Notes d'agrumes et de menthe, Utilisation: Vaporiser sur la peau pour une sensation de fraîcheur et un parfum subtil.",
detailsURL:"./details/parfum-frais.html"
 },
    {
id: 9, 
nom:"Parfum Boisé" , 
PRIX: 20000, 
image:"./images/parfum-boise.jpg",
description: "Un parfum riche et profond, idéal pour les soirées spéciales.",
details:"Détails:Taille: 65ml, Ingrédients: Notes de cèdre, de santal et de musc, Utilisation: Vaporiser sur la peau pour une fragrance chaleureuse et enveloppante.",
detailsURL:"./details/parfum-boise.html"
},
    {
id: 10, 
nom:"Parfum Oriental" , 
PRIX: 25000 , 
image:"./images/parfum-oriental.jpg",
description: "Un parfum chaud et épicé, parfait pour les occasions festives.",
details:"Détails:Taille: 75ml, Ingrédients: Mélange d'épices, de vanille et de bois précieux, Utilisation: Vaporiser sur la peau pour une fragrance exotique et captivante.",
detailsURL:"./details/parfum-oriental.html"
 },
    {
id: 11, 
nom:"Parfum Floral" , 
PRIX: 18000 , 
image:"./images/parfum-floral.jpg",
description: "Un parfum doux et romantique, idéal pour le printemps.",
details:"Détails:Taille: 60ml, Ingrédients: Notes de rose, de jasmin et de pivoine, Utilisation: Vaporiser sur la peau pour une fragrance légère et féminine.",
detailsURL:"./details/parfum-floral.html"
 },
    {       
id: 12, 
nom:"HUILE PARFUMEE" , 
PRIX: 15000 , 
image:"./images/huile-parfumee2.jpg",
description: "Une huile parfumée légère et rafraîchissante pour une sensation de bien-être.",
details:"Détails:Taille: 90ml, Ingrédients: Huiles essentielles d'agrumes et de fleurs, Utilisation: Appliquer sur la peau pour une hydratation et un parfum subtil.",
detailsURL:"./details/huile-parfumee2.html"
 },
    {
id: 13, 
nom:"Parfum Fruité" , 
PRIX: 22000 , 
image:"./images/parfum-fruite.jpg",
description: "Un parfum vibrant et énergique, idéal pour le quotidien.",
details:"Détails:Taille: 70ml, Ingrédients: Notes de fruits rouges, de pêche et de melon, Utilisation: Vaporiser sur la peau pour une fragrance joyeuse et rafraîchissante.",
detailsURL:"./details/parfum-fruite.html"
 },
    {
id: 14, 
nom:"Parfum Cuir" , 
PRIX: 30000 , 
image:"./images/parfum-cuir.jpg",
description: "Un parfum audacieux et sophistiqué, parfait pour les amateurs de senteurs intenses.",
details:"Détails:Taille: 80ml, Ingrédients: Notes de cuir, de tabac et de bois fumé, Utilisation: Vaporiser sur la peau pour une fragrance puissante et captivante.",
detailsURL:"./details/parfum-cuir.html"
 },
    {
id: 15, 
nom:"Parfum Aquatique" , 
PRIX: 16000 , 
image:"./images/parfum-aquatique.jpg",
description: "Un parfum frais et vivifiant, idéal pour les journées chaudes.",
details:"Détails:Taille: 65ml, Ingrédients: Notes marines, de citron et de menthe, Utilisation: Vaporiser sur la peau pour une sensation de fraîcheur et un parfum subtil.",
detailsURL:"./details/parfum-aquatique.html"
 },
    {
id: 16, 
nom:"arfum Gourmand" , 
PRIX: 24000 , 
image:"./images/parfum-gourmand.jpg",
description: "Un parfum sucré et délicieux, parfait pour les amateurs de douceurs.",
details:"Détails:Taille: 75ml, Ingrédients: Notes de vanille, de caramel et de chocolat, Utilisation: Vaporiser sur la peau pour une fragrance chaleureuse et appétissante.",
detailsURL:"./details/parfum-gourmand.html"
    }
];

//fonction pour afficher les produits
function afficherlisteProduits(){
    //Récupération de l'élément HTML qui contiendra la liste des produits
    const container = document.getElementById(' products-container');
    //je parcours la liste des produits
    produits.forEach(produit => {
        //Création d'un élément HTML pour chaque produit
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
    
        productCard.innerHTML = `div class="product-card">
        <img src="${produit.image}" alt="${produit.nom}">
        <h3>${produit.nom}</h3>
        <p>${produit.description}</p>
        <p>PRIX: ${produit.PRIX} FCFA</p>
        <a href="${produit.detailsURL}">Voir Détails</a><i style='font-size:24px' class='far'>&#xf06e;</i>onclick="window.location='${produit.detailsURL}'"
        <button>Ajouter au Panier</button>
        div>`;

        container.appendChild(productCard);

    });
}

afficherlisteProduits();

//Fonctoion pour ajouter un produit dans le panier
function ajouterAuPanier(produitId) {
    const produit = produits.find(p => p.id === produitId);
    const existingproduit = panier.find(p => p.id === produitId);

    if (existingproduit) {
        alert('Ce produit est déjà dans le panier.');
    } else {
        panier.push(produit);
        alert('Produit ajouté au panier avec succes.');
        console.log(panier);
    }
        }
 function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    cartCount.textContent = panier.length;
}
updateCartCount();


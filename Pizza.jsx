// AjoutPizza.js
import React, { useState } from "react";


import "./App.css";

function AjoutPizza() {//todo first
  const [pizza, setPizza] = useState({
    nom: "",
    taille: "",
    prix: "",
    categorie: "",
    description: "",
    image: "",
  });

  const [affiche, setAffiche] = useState(false);

  const handleChange = (e) => {
    setPizza({ ...pizza, [e.target.name]: e.target.value });
  };

  const handleAjouter = () => {
    setAffiche(true);
  };

  return (
    <div className="container">
      <h2 className="titre">🍕 Ajouter une Pizza</h2>

      <div className="formulaire">
        <input
          type="text"
          name="nom"
          placeholder="Nom de la pizza"
          value={pizza.nom}
          onChange={handleChange}
        />
        <input
          type="text"
          name="taille"
          placeholder="Taille (Petite / Moyenne / Grande)"
          value={pizza.taille}
          onChange={handleChange}
        />
        <input
          type="number"
          name="prix"
          placeholder="Prix"
          value={pizza.prix}
          onChange={handleChange}
        />
        <input
          type="text"
          name="categorie"
          placeholder="Catégorie"
          value={pizza.categorie}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={pizza.description}
          onChange={handleChange}
        />

        <button className="btn-ajouter" onClick={handleAjouter}>
          Ajouter
        </button>
      </div>

      {affiche && (
        <div className="carte-pizza">
          <h3>Pizza Ajoutée ✅</h3>
          <p><strong>Nom :</strong> {pizza.nom}</p>
          <p><strong>Taille :</strong> {pizza.taille}</p>
          <p><strong>Prix :</strong> {pizza.prix} DH</p>
          <p><strong>Catégorie :</strong> {pizza.categorie}</p>
          <p><strong>Description :</strong> {pizza.description}</p>
          
        </div>
      )}
    </div>
  );
}



function ListePizzas({ pizzas }) {
  return (
    <div className="container">
      <h2 className="titre">📋 Liste des Pizzas</h2>

      <table className="table-pizzas">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Taille</th>
            <th>Prix</th>
            <th>Catégorie</th>
            <th>Description</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {pizzas.map((pizza) => (
            <tr key={pizza.id}>
              <td>{pizza.nom}</td>
              <td>{pizza.taille}</td>
              <td>{pizza.prix} DH</td>
              <td>
                <span className="badge">{pizza.categorie}</span>
              </td>
              <td>{pizza.description}</td>
              <td>
                {pizza.image && (
                  <img
                    src={pizza.image}
                    alt={pizza.nom}
                    width="80"
                    className="img-pizza"
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
// RechercheCategorie.js


function RechercheCategorie({ pizzas }) {
  const [categorie, setCategorie] = useState("");

  const pizzasFiltrees = pizzas.filter((p) =>
    p.categorie.toLowerCase().includes(categorie.toLowerCase())
  );

  return (
    <div className="container">
      <h2 className="titre">🔍 Rechercher par Catégorie</h2>

      <div className="formulaire">
        <input  size="8"
          type="text"
          placeholder="Entrer une catégorie (ex: Classique)"
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
        />
      </div>

      {categorie === "" ? (
        <p className="message-info">Veuillez saisir une catégorie.</p>
      ) : pizzasFiltrees.length === 0 ? (
        <p className="message-erreur">
          aucune pizza trouvée pour cette catégorie
        </p>
      ) : (
        <table className="table-pizzas">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Taille</th>
              <th>Prix</th>
              <th>Catégorie</th>
              <th>Description</th>
              <th>Image</th>
            </tr>
          </thead>
          <tbody>
            {pizzasFiltrees.map((pizza) => (
              <tr key={pizza.id}>
                <td>{pizza.nom}</td>
                <td>{pizza.taille}</td>
                <td>{pizza.prix} DH</td>
                <td>
                  <span className="badge">{pizza.categorie}</span>
                </td>
                <td>{pizza.description}</td>
                <td>
                  {pizza.image && (
                    <img
                      src={pizza.image}
                      alt={pizza.nom}
                      width="80"
                      className="img-pizza"
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export   {RechercheCategorie};


export  {ListePizzas};
export default AjoutPizza;

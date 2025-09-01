// import { useState } from "react";

// function SearchBar() {
//   // 1️⃣ on crée un state pour stocker le texte que l’utilisateur tape
//   const [query, setQuery] = useState("");

//   // 2️⃣ fonction qui s’exécute à chaque changement dans l’input
//   const handleChange = (e) => {
//     setQuery(e.target.value); // on met à jour le state avec ce que l’utilisateur écrit
//   };

//   return (
//     <div>
//       {/* 3️⃣ input relié au state */}
//       <input
//         type="text"
//         placeholder="Rechercher un film..."
//         value={query} // input est synchronisé avec query
//         onChange={handleChange} // chaque changement met à jour query
//       />

//       {/* 4️⃣ affichage du texte tapé */}
//       <p>Tu recherches : {query}</p>
//     </div>
//   );
// }

// export default SearchBar;

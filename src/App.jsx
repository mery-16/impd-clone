//src/App.jsx
 
//  import Trending from "./Pages/Trending";
//  import Message from "./practice/message";

//  function App() {
//    return (
//      <div> 
     
//        <Message/>
//      </div>
//    );
// }

//  export default App;
//  import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import Trending from "./Pages/Trending";
//  import Movies from "./Pages/Movies";
//  import Series from "./Pages/Series";
//  import Header from "./components/Header";
//  import MovieDetails from "./Pages/MovieDetails";
//  import SearchBar from "./components/SearchBar";

//  function App() {
//    return (
//      <di>
//      <Router>
//        <Header />
//        <Routes>
//          <Route path="/" element={<Trending />} />
//          <Route path="/movies" element={<Movies />} />
//         <Route path="/series" element={<Series />} />
//          <Route path="/movie/:id" element={<MovieDetails />} />
//       </Routes>
//      </Router>
    
//       <SearchBar/>
//      </di>
//   );
//  }

//  export default App;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Trending from "./Pages/Trending";
import Movies from "./Pages/Movies";
import Series from "./Pages/Series";
import MovieDetails from "./Pages/MovieDetails";

export default function App() { 
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Router>
        <Header />
        <main className="relative">
          <Routes>
            <Route path="/" element={<Trending/>} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/series" element={<Series />} />
            <Route path="/:type/:id" element={<MovieDetails />} />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

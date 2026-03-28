import { Link } from "react-router-dom"
import { useState } from "react"
import { addToFav,removeFromFav,isFav } from '../components/Fav';
import { toast } from 'react-toastify';

function MovieCard({movie}) {


  const [fav,setFav]=useState(isFav(movie.id))


  const toggleFav =() =>{
          if(fav){
              removeFromFav(movie.id);
              toast.info(`${movie.title} removed From Favourites`);
          }else{
              addToFav(movie)
              toast.success(`${movie.title} Added to Favourites!!`)
          }
          setFav(!fav)
      }
 
  
  return (
    <div className="bg-gray-500 rounded-xl p-4 justify-around flex flex-col ">
        <img src={`https://image.tmdb.org/t/p/w200/${movie.poster_path}`} alt={MovieCard.title} className="object-cover h-80"/>
        
        <div>
          <div className="flex justify-between">
            <h3 className="text-red-950  font-semibold mb-2 p-2 ">{movie.title}</h3>
            <button
            onClick={toggleFav}
            className="">{fav ? "❤️" : "🤍" }</button>
          </div>

            
            <div className="flex items-baseline-last justify-between ">
                <span className="bg-yellow-300 rounded-xl text-gray-500 font-bold p-2">{movie.vote_average}</span>
                <Link className="bg-gray-600 text-gray-200 p-2 rounded-xl" to={`/movie-details/${movie.id}`} >View Details ➡️</Link>
            </div>
        </div>
    </div>
  )
}

export default MovieCard
import Modal from "./Modal";
import { useState, useRef, useEffect } from "react";
import { useGames } from "../../hooks/useGames";
import Poster from "./Poster";
import StarRating from "./StarRating";
import { Heart } from "lucide-react";
import { useUser } from "../../hooks/useUser";
import axios from "axios";
const API_URL = "http://localhost:8000/api";




const LogModal = ({isOpen, onClose}) => {
    const games = useGames();

    const [ assignedRating, setAssignedRating ] = useState(0);
    const [ activeGame, setActiveGame ] = useState();
    const [ isGameActive, setIsGameActive ] = useState(false);
    const [filteredGames, setFilteredGames] = useState(games);
    const [searchQuery, setSearchQuery] = useState('');
    

    const [review, setReview] = useState({
        userId: 'testuser',
        gameId: isGameActive ? activeGame.id : '',
        date_played: (new Date(Date.now())).toISOString().slice(0,10),
        rating: "",
        liked: false,
        text: "",
    })

    useEffect(() => {
        if(!games) return;
        setFilteredGames(games.filter(g => g.title.toLowerCase().includes(searchQuery.toLowerCase())));
    }, [ searchQuery ]);

    useEffect(() => {
        let value = isGameActive ? activeGame.id : '';
        let name = 'gameId';
        setReview({
            ...review,
            [name]: value, // sanitize content text to not include special characters / white spaces
        })
    }, [ isGameActive, activeGame ]);

    const handleGameClick = (game) => {
        setActiveGame(game);
        setIsGameActive(true);
    }

    const handleLogGame = async (event) => {
        event.preventDefault();
        await axios.post("http://localhost:8000/api/reviews", review)
            .then(response => {
                console.log('Success:', response.data);
                console.log(response.json());
            })
            .catch(error => {
                console.error('Error:', error);
            });
        onClose();
    }

    const handleChange = (event) => {
        let value = event.target.value;
        let name = event.target.name;
        setReview({
            ...review,
            [name]: value, // sanitize content text to not include special characters / white spaces
        })
    }

    const handleLiked = (event) => {
        let value = event.target.checked;
        let name = event.target.name;
        setReview({
            ...review,
            [name]: value, // sanitize content text to not include special characters / white spaces
        })
    }

    const handleRatingChange = (rating) => {
        setAssignedRating(rating);
        let value = rating;
        let name = 'rating';
        setReview({
            ...review,
            [name]: value, // sanitize content text to not include special characters / white spaces
        })
      };

    return(
        <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Log a Game"
      >
        {!isGameActive ? (
           <div className="p-4">
             <input 
               autoFocus
               type="text" 
               placeholder="Search games..." 
               className="w-full bg-white border-2 rounded-full p-2 mb-4 text-black border-black placeholder-zinc-500 focus:border-4"
               onChange={(e) => {
                 setSearchQuery(e.target.value.toLowerCase());
               }}
             />
             <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
               {filteredGames.map(g => (
                 <div key={g.id} onClick={() => {handleGameClick(g)}} className="flex bg-orange-200 items-start outline-2 outline-black m-2 justify-start gap-2 p-2 hover:bg-amber-300 rounded cursor-pointer">
                    <span className=" text-start text-sm text-black">{g.title}</span>
                 </div>
               ))}
             </div>
           </div>
        ) : (
          <form onSubmit={handleLogGame} className="p-6 space-y-6">
            <div className="flex gap-4 flex-col">
               <Poster game={activeGame} size="sm" className="w-full h-50 outline-2 outline-black rounded-lg" />
               <div>
                 <h4 className="text-black font-bold text-lg">{activeGame.title}</h4>
                 <p className="text-zinc-900 text-sm">{activeGame.year}</p>
               </div>
            </div>

            <pre>{JSON.stringify(review, null, 3)}</pre>

            <div className="space-y-4 border-t border-zinc-800 pt-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-bold text-black tracking-wider">Date Played</label>
                <input name="date_played" onChange={handleChange} type="date" className="bg-white text-black rounded border-2 border-black p-2 text-sm w-full outline-none focus:ring-1 focus:ring-green-500" defaultValue={new Date().toISOString().split('T')[0]} />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-bold text-black tracking-wider">Rating</label>
                <div className="flex flex-col items-center justify-between bg-white text-black border-2 border-black p-3 rounded-full">
                    <div className="flex items-center gap-2 mb-3">
                      <StarRating interactive onValueChange={handleRatingChange}/>
                    </div>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" name="liked" className="hidden peer" onClick={handleLiked} />
                    <Heart className="w-5 h-5 text-zinc-600 peer-checked:text-red-500 peer-checked:fill-red-500 transition-colors" />
                    <span className="text-xs text-black group-hover:text-zinc-500">Like</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-bold text-black tracking-wider">Review</label>
                <textarea 
                  name="text"
                  rows={4}
                  placeholder="Add a review..."
                  className="w-full bg-white text-black border-2 border-black rounded p-3 text-sm resize-none outline-none focus:ring-1 focus:border-4 placeholder-zinc-600"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsGameActive(false)}
                className="px-4 py-2 rounded text-black hover:text-zinc-500 text-sm font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-green-600 hover:bg-green-500 text-white rounded font-bold text-sm transition-colors shadow-lg shadow-green-900/20"
              >
                Save
              </button>
            </div>
          </form>
        )}
      </Modal>
    );
}

export default LogModal;
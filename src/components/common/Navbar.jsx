import { Gamepad2, Search, User, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import LogModal from "./LogModal";

const Navbar = ({ logModalTrigger }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [games, setGames] = useState([]);
    const [filteredGames, setFilteredGames] = useState([]);
    const [error, setError] = useState();
    const [loading, setLoading] = useState(false);
    const [activeGame, setActiveGame] = useState(false);
    
    const navigate = useNavigate();
    const [showLogModal, setShowLogModal] = useState(false);
    

    useEffect(() => {
        // get trending games
        const fetchData = async () => {
            setLoading(true);
            try {
              const response = await fetch('http://localhost:8000/api/games');
              if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
              }
              const result = await response.json();
              setGames(result);
            } catch (error) {
              setError(error);
            } finally {
              setLoading(false);
            }
          };
          fetchData();
    }, []);

    useEffect(() => {
        if(!games) return;
        setFilteredGames(games.filter(g => g.title.toLowerCase().includes(searchQuery.toLowerCase())));
    }, [ searchQuery ]);

    const handleGameClick = (id) => {
        navigate(`/game/${id}`);
    }

    return(
      <nav className="sticky top-0 z-40 bg-red-200 backdrop-blur-md border-2 border-black rounded-xl mb-4">
      
      <LogModal isOpen={showLogModal} onClose={() => setShowLogModal(false)}/>
      
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => { navigate('/'); setActiveGame(null); }}
        >
          <Gamepad2 className="w-8 h-8 text-black group-hover:text-orange-400 transition-colors" />
          <span className="text-xl font-black text-black tracking-tighter hidden md:block">CHECKPOINTER</span>
        </div>

        <div className="flex-1 max-w-lg relative hidden md:block text-black">
          <input 
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-orange-100 border border-black text-black rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-sm"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-black" />
          
          {/* Search Dropdown */}
          {searchQuery && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-orange-100 border border-zinc-700 rounded-lg shadow-xl overflow-hidden max-h-64 overflow-y-auto">
              {filteredGames.length > 0 ? (
                filteredGames.map(game => (
                  <div 
                    key={game.id}
                    onClick={() => { handleGameClick(game.id); setSearchQuery(''); }}
                    className="flex items-center justify-start gap-3 p-3 hover:bg-white border-black cursor-pointer"
                  >
                    <img className='w-10 h-10 object-cover outline-black outline-1 rounded' src={game.cover_image} alt={game.title} />
                    <div className="flex flex-col justify-start line-clamp-1 items-start">
                      <div className="text-black text-sm font-bold">{game.title}</div>
                      <div className="text-black text-xs">{game.year}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-zinc-500 text-sm">No games found.</div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <button 
            className="hidden md:flex items-center gap-2 text-black text-xs font-bold uppercase tracking-widest hover:text-zinc-500 active:text-fuchsia-800"
            onClick={() => { setView('profile'); setActiveGame(null); }}
          >
            <User className="w-4 h-4" />
            <span>Profile</span>
          </button>
          <button 
            className="flex items-center gap-2 bg-white hover:bg-green-500 text-black border-black border-2 px-4 py-2 rounded font-bold transition-colors text-sm"
            onClick={() => { setShowLogModal(true);}}
          >
            <Plus className="w-4 h-4" />
            <span className="hidden md:inline">Log Game</span>
          </button>
        </div>
      </div>
    </nav>
    );
}
    
export default Navbar;

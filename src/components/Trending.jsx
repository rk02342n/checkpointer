import { useState, useEffect} from "react"
import Poster from "./common/Poster";

// --- MOCK DATA ---

const Trending = ({onGameClick}) => {
    const [trendingGames, setTrendingGames] = useState([]);
    const [data, setData] = useState([]);
    const [error, setError] = useState();
    const [loading, setLoading] = useState(false);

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
              setData(result);
            } catch (error) {
              setError(error);
            } finally {
              setLoading(false);
            }
          };
          fetchData();
    }, []);

    useEffect(() => {
        setTrendingGames(data.slice(10,17));
    }, [data]);

return (
    <section id="browse">
        <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-2">
            <h2 className="text-black text-sm font-bold uppercase tracking-widest">Popular This Week</h2>
            <span className="text-xs text-zinc-500 hover:text-white cursor-pointer transition-colors">More</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6 mx-60 items-start">
            {trendingGames.slice(0, 6).map(game => (
                <div key={game.id} className="flex flex-col justify-center items-center gap-3">
                <Poster className='outline-2 outline-black rounded-md' game={game} onClick={(e) => onGameClick(game)} />
                <p className="font-sans font-semibold text-black">{game.title}</p>
                </div>
            ))}
        </div>
    </section>
)}

export default Trending;

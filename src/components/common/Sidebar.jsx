import { useGames } from '../../hooks/useGames';
import { MOCK_GAMES, MOCK_REVIEWS } from './../../assets/Mock'
import Poster from './Poster';
import { useNavigate } from 'react-router-dom';


const Sidebar = () => {
  const navigate = useNavigate();
  const games = useGames();
  const reviews = MOCK_REVIEWS;

  const handleGameClick = (id) => {
    navigate(`/game/${id}`);
}

    return(
        <div className="space-y-8">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-4">
              <h2 className="text-zinc-300 text-sm font-bold uppercase tracking-widest">Checkpointer News</h2>
            </div>
            <div className="bg-zinc-900/50 p-4 rounded-lg border border-zinc-800/50 space-y-4">
              <div className="group cursor-pointer">
                <h3 className="text-white text-sm font-bold mb-1 group-hover:text-green-500 transition-colors">Top 10 RPGs of the Decade</h3>
                <p className="text-zinc-500 text-xs">Our editors rank the best role-playing experiences.</p>
              </div>
              <div className="group cursor-pointer">
                <h3 className="text-white text-sm font-bold mb-1 group-hover:text-green-500 transition-colors">The Art of Pixel Graphics</h3>
                <p className="text-zinc-500 text-xs">Exploring the resurgence of retro aesthetics.</p>
              </div>
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-4">
              <h2 className="text-zinc-300 text-sm font-bold uppercase tracking-widest">New on Database</h2>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {games.slice(6, 9).map(game => (
                <Poster key={game.id} game={game} size="sm" onClick={handleGameClick} />
              ))}
            </div>
          </div>
        </div>
    )
}

export default Sidebar;
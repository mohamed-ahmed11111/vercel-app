

import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [games, setGames] = useState([]);
  const [selectedGame, setSelectedGame] = useState(null);

  // جلب قائمة الألعاب
  useEffect(() => {
    const options = {
      method: "GET",
      url: "https://free-to-play-games-database.p.rapidapi.com/api/games",
      params: { category: "Permadeath" },
      headers: {
        "x-rapidapi-key": "49ebdeb0b7msh066cd3f13b6de9cp1ac212jsnca9c955d773e",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    axios
      .request(options)
      .then((response) => setGames(response.data))
      .catch((error) => console.error(error));
  }, []);

  // جلب تفاصيل لعبة واحدة
  const fetchGameDetails = async (id) => {
    const options = {
      method: "GET",
      url: "https://free-to-play-games-database.p.rapidapi.com/api/game",
      params: { id },
      headers: {
        "x-rapidapi-key": "49ebdeb0b7msh066cd3f13b6de9cp1ac212jsnca9c955d773e",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    try {
      const response = await axios.request(options);
      setSelectedGame(response.data);
    } catch (error) {
      console.error("❌ خطأ في تحميل التفاصيل:", error);
    }
  };

  const closeDetails = () => {
    setSelectedGame(null);
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white py-6 relative container mx-auto">
      {/* كل المحتوى جوه container */}
      <div className="container mx-auto px-4">
        {/* شبكة الألعاب */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ${
            selectedGame ? "blur-sm pointer-events-none" : ""
          }`}
        >
          {games.map((game) => (
            <div
              key={game.id}
              onClick={() => fetchGameDetails(game.id)}
              className="cursor-pointer bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-700 group transition duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={game.thumbnail}
                  alt={game.title}
                  className="w-full h-48 object-cover brightness-75 group-hover:brightness-110 transform group-hover:scale-110 transition-all duration-500"
                />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold">{game.title}</h2>
                  <span className="text-sm bg-blue-600 px-2 py-1 rounded font-medium">
                    Free
                  </span>
                </div>
                <p className="text-gray-400 text-sm h-12 overflow-hidden text-ellipsis">
                  {game.short_description}
                </p>
                <div className="flex justify-between mt-4">
                  <span className="bg-gray-700 text-xs px-2 py-1 rounded">
                    {game.genre}
                  </span>
                  <span className="bg-gray-700 text-xs px-2 py-1 rounded">
                    {game.platform}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* مودال التفاصيل */}
      {selectedGame && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-start z-50 overflow-auto py-6">
          <div className="container mx-auto px-4">
            <div className="relative bg-gray-900 rounded-lg shadow-xl w-full overflow-hidden">
              {/* زر الإغلاق */}
              <button
                onClick={closeDetails}
                className="absolute top-4 right-4 text-gray-300 hover:text-white text-2xl z-20"
                aria-label="Close"
              >
                &times;
              </button>

              {/* محتوى المودال */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
                {/* صورة على الشمال */}
                <div className="md:col-span-1">
                  <div className="w-full h-full max-h-[440px] rounded overflow-hidden border border-gray-700">
                    <img
                      src={selectedGame.thumbnail}
                      alt={selectedGame.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* النصوص على اليمين */}
                <div className="md:col-span-2 text-gray-100 flex flex-col">
                  <h2 className="text-3xl font-bold mb-2">
                    {selectedGame.title}
                  </h2>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-blue-500 text-xs px-3 py-1 rounded-full">
                      {selectedGame.genre}
                    </span>
                    <span className="bg-gray-700 text-xs px-3 py-1 rounded-full">
                      {selectedGame.platform}
                    </span>
                    {selectedGame.status && (
                      <span className="bg-green-600 text-xs px-3 py-1 rounded-full">
                        {selectedGame.status}
                      </span>
                    )}
                  </div>

                  {/* الوصف */}
                  <div
                    className="text-gray-300 leading-relaxed mb-6 overflow-auto"
                    style={{ maxHeight: 240 }}
                  >
                    <p>{selectedGame.description}</p>
                  </div>

                  {/* الأزرار */}
                  <div className="mt-auto flex items-center gap-4">
                    {selectedGame.game_url && (
                      <a
                        href={selectedGame.game_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-4 py-2 border border-yellow-400 rounded hover:bg-yellow-400 hover:text-black transition"
                      >
                        Show Game
                      </a>
                    )}

                    <button
                      onClick={closeDetails}
                      className="px-4 py-2 border border-gray-600 rounded hover:bg-gray-800 transition text-sm"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

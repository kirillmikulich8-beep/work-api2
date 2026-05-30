import { useState, useEffect } from 'react';

function App() {
  const [city, setCity] = useState('Minsk');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const cities = ['Minsk', 'Grodno', 'Brest'];
  const apiKey = 'f45440eccbef8183794d0c043fd7712d';

  useEffect(() => {
    setLoading(true);
    
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
      .then(response => response.json())
      .then(data => {
        setWeather({
          temp: Math.round(data.main.temp),
          feelsLike: Math.round(data.main.feels_like),
          cloudy: data.weather[0].main === 'Clouds',
          windSpeed: Math.round(data.wind.speed),
        });
        setLoading(false);
      });
  }, [city]);

  if (loading) return (
    <div className="fixed inset-0 flex justify-center items-center bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1920)' }}>
      <div className="text-white text-2xl bg-black/50 px-6 py-3 rounded">Loading...</div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-cover bg-center bg-no-repeat overflow-auto" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1920)' }}>
      <div className="min-h-screen flex justify-center items-center p-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-8 w-80 text-center shadow-xl">
          <h1 className="mb-5 text-2xl font-bold text-gray-800">Belarus Weather</h1>
          
          <select 
            value={city} 
            onChange={(e) => setCity(e.target.value)}
            className="p-2 mb-8 text-base w-full border border-gray-300 rounded bg-white"
          >
            {cities.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="text-6xl">{weather.cloudy ? '☁️' : '☀️'}</div>
            <div className="text-5xl font-bold text-gray-800">{weather.temp}°C</div>
          </div>
          
          <div className="text-lg text-gray-700 mb-2">
            Feels like: {weather.feelsLike}°C
          </div>
          
          <div className="text-base text-gray-600 mb-2">
            {weather.cloudy ? '☁️ Cloudy' : '✨ Clear'}
          </div>

          <div className="text-base text-gray-600 border-t border-gray-200 pt-4 mt-2">
            <span className="font-semibold">💨 Wind speed:</span> {weather.windSpeed} m/s
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

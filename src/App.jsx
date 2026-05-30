import { useState, useEffect } from 'react';

function App() {
  const [city, setCity] = useState('Minsk');
  const [weather, setWeather] = useState(null);
  const [weekly, setWeekly] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const cities = ['Minsk', 'Grodno', 'Brest'];
  const apiKey = 'f45440eccbef8183794d0c043fd7712d';

  useEffect(() => {
    setLoading(true);
    setSelected(null);
    
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
      .then(res => res.json())
      .then(data => {
        setWeather({
          temp: Math.round(data.main.temp),
          feelsLike: Math.round(data.main.feels_like),
          cloudy: data.weather[0].main === 'Clouds',
          wind: data.wind.speed,
          humidity: data.main.humidity,
        });
      });
    
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
      .then(res => res.json())
      .then(data => {
        const days = {};
        const weekDays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
        
        data.list.forEach(item => {
          const date = new Date(item.dt * 1000);
          const dayKey = date.toLocaleDateString();
          const hour = date.getHours();
          
          if (!days[dayKey]) {
            days[dayKey] = {
              day: weekDays[date.getDay()],
              date: dayKey,
              hours: []
            };
          }
          
          days[dayKey].hours.push({
            time: hour,
            temp: Math.round(item.main.temp),
            feelsLike: Math.round(item.main.feels_like),
            cloudy: item.weather[0].main === 'Clouds',
            wind: item.wind.speed,
            humidity: item.main.humidity,
            desc: item.weather[0].description
          });
        });
        
        const weeklyData = Object.values(days).slice(0, 5).map(day => ({
          ...day,
          avgTemp: Math.round(day.hours.reduce((s, h) => s + h.temp, 0) / day.hours.length),
          main: day.hours[Math.floor(day.hours.length / 2)]
        }));
        
        setWeekly(weeklyData);
        setLoading(false);
      });
  }, [city]);

  const getHour = (h) => {
    if (h === 0) return '12 ночи';
    if (h === 1) return '1 ночи';
    if (h === 2) return '2 ночи';
    if (h === 3) return '3 ночи';
    if (h === 4) return '4 утра';
    if (h === 5) return '5 утра';
    if (h === 6) return '6 утра';
    if (h === 7) return '7 утра';
    if (h === 8) return '8 утра';
    if (h === 9) return '9 утра';
    if (h === 10) return '10 утра';
    if (h === 11) return '11 утра';
    if (h === 12) return '12 дня';
    if (h === 13) return '1 дня';
    if (h === 14) return '2 дня';
    if (h === 15) return '3 дня';
    if (h === 16) return '4 дня';
    if (h === 17) return '5 вечера';
    if (h === 18) return '6 вечера';
    if (h === 19) return '7 вечера';
    if (h === 20) return '8 вечера';
    if (h === 21) return '9 вечера';
    if (h === 22) return '10 вечера';
    return '11 вечера';
  };

  if (loading) return (
    <div className="fixed inset-0 flex justify-center items-center bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1920)' }}>
      <div className="bg-black/50 text-white px-6 py-3 rounded">Загрузка...</div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-cover bg-center overflow-auto" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=1920)' }}>
      <div className="min-h-screen flex justify-center items-center p-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 w-full max-w-4xl shadow-xl">
          <h1 className="text-2xl font-bold text-center mb-4">Погода в Беларуси</h1>
          
          <select value={city} onChange={(e) => setCity(e.target.value)} className="p-2 mb-6 w-full border rounded bg-white">
            {cities.map(c => <option key={c}>{c}</option>)}
          </select>
          
          {weather && (
            <div className="text-center mb-8 pb-6 border-b">
              <div className="flex justify-center gap-4 mb-3">
                <div className="text-6xl">{weather.cloudy ? '☁️' : '☀️'}</div>
                <div className="text-5xl font-bold">{weather.temp}°C</div>
              </div>
              <div className="text-gray-700 mb-2">Ощущается как: {weather.feelsLike}°C</div>
              <div className="flex justify-center gap-6 text-sm text-gray-600">
                <div>💨 Ветер: {weather.wind} м/с</div>
                <div>💧 Влажность: {weather.humidity}%</div>
              </div>
            </div>
          )}
          
          {!selected ? (
            <div>
              <h2 className="text-xl font-semibold text-center mb-4">Прогноз на 5 дней</h2>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {weekly.map((day, i) => (
                  <button key={i} onClick={() => setSelected(day)} className="bg-gray-50 rounded-lg p-4 text-center hover:bg-gray-100">
                    <div className="font-bold text-lg mb-2">{day.day}</div>
                    <div className="text-3xl mb-2">{day.main.cloudy ? '☁️' : '☀️'}</div>
                    <div className="text-xl font-bold">{day.avgTemp}°C</div>
                    <div className="text-xs text-gray-500 mt-2">Нажмите для деталей →</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <button onClick={() => setSelected(null)} className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">← Назад</button>
              <h2 className="text-xl font-semibold text-center mb-2">{selected.day}, {selected.date}</h2>
              <p className="text-center text-gray-500 text-sm mb-6">Почасовой прогноз</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {selected.hours.map((h, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-3 text-center">
                    <div className="font-bold mb-2">{getHour(h.time)}</div>
                    <div className="text-2xl mb-1">{h.cloudy ? '☁️' : '☀️'}</div>
                    <div className="text-lg font-bold">{h.temp}°C</div>
                    <div className="text-xs text-gray-500">Ощущается: {h.feelsLike}°C</div>
                    <div className="text-xs text-gray-500">💨 {h.wind} м/с</div>
                    <div className="text-xs text-gray-500">💧 {h.humidity}%</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

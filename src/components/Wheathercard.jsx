function Wheathercard({ wheather }) {
    return (
        <div className="weather-card">
            <h2>
                {wheather.name},{wheather.sys.country}
            </h2>
            <p>🌡️ {wheather.main.temp}°C</p>
            <p>💧 Humidity: {wheather.main.humidity}%</p>
            <p>💨 Wind: {wheather.wind.speed} m/s</p>
            <p>{wheather.weather[0].description}</p>
            <img src={`https://openweathermap.org/img/wn/${wheather.weather[0].icon}@2x.png`} alt="weather icon" />
        </div>
    );
}
export default Wheathercard;
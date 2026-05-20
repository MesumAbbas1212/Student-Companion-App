const WEATHER_API_KEY = 'YOUR_OPENWEATHER_API_KEY';

export const fetchWeather = async (city = 'Islamabad') => {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${WEATHER_API_KEY}`
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Weather fetch failed');
    return {
      city: data.name,
      temp: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
    };
  } catch (err) {
    throw err;
  }
};

export const fetchMovies = async () => {
  try {
    const res = await fetch('https://dummyjson.com/products?limit=20');
    const data = await res.json();
    return data.products.map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      image: item.thumbnail,
      rating: item.rating,
      category: item.category,
      price: item.price,
      brand: item.brand || 'N/A',
    }));
  } catch (err) {
    throw err;
  }
};

export const fetchProductDetail = async (id) => {
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await res.json();
    return {
      id: data.id,
      title: data.title,
      description: data.description,
      image: data.thumbnail,
      images: data.images,
      rating: data.rating,
      category: data.category,
      price: data.price,
      brand: data.brand || 'N/A',
      stock: data.stock,
    };
  } catch (err) {
    throw err;
  }
};

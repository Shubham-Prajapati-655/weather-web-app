export const getWmoCondition = (code, isDay = 1) => {
  const dayOrNight = isDay ? 'd' : 'n';
  const conditions = {
    0: { desc: 'Clear sky', icon: `01${dayOrNight}` },
    1: { desc: 'Mainly clear', icon: `02${dayOrNight}` },
    2: { desc: 'Partly cloudy', icon: `03${dayOrNight}` },
    3: { desc: 'Overcast', icon: `04${dayOrNight}` },
    45: { desc: 'Fog', icon: `50${dayOrNight}` },
    48: { desc: 'Depositing rime fog', icon: `50${dayOrNight}` },
    51: { desc: 'Light drizzle', icon: `09${dayOrNight}` },
    53: { desc: 'Moderate drizzle', icon: `09${dayOrNight}` },
    55: { desc: 'Dense drizzle', icon: `09${dayOrNight}` },
    56: { desc: 'Light freezing drizzle', icon: `09${dayOrNight}` },
    57: { desc: 'Dense freezing drizzle', icon: `09${dayOrNight}` },
    61: { desc: 'Slight rain', icon: `10${dayOrNight}` },
    63: { desc: 'Moderate rain', icon: `10${dayOrNight}` },
    65: { desc: 'Heavy rain', icon: `10${dayOrNight}` },
    66: { desc: 'Light freezing rain', icon: `13${dayOrNight}` },
    67: { desc: 'Heavy freezing rain', icon: `13${dayOrNight}` },
    71: { desc: 'Slight snow fall', icon: `13${dayOrNight}` },
    73: { desc: 'Moderate snow fall', icon: `13${dayOrNight}` },
    75: { desc: 'Heavy snow fall', icon: `13${dayOrNight}` },
    77: { desc: 'Snow grains', icon: `13${dayOrNight}` },
    80: { desc: 'Slight rain showers', icon: `09${dayOrNight}` },
    81: { desc: 'Moderate rain showers', icon: `09${dayOrNight}` },
    82: { desc: 'Violent rain showers', icon: `09${dayOrNight}` },
    85: { desc: 'Slight snow showers', icon: `13${dayOrNight}` },
    86: { desc: 'Heavy snow showers', icon: `13${dayOrNight}` },
    95: { desc: 'Thunderstorm', icon: `11${dayOrNight}` },
    96: { desc: 'Thunderstorm with slight hail', icon: `11${dayOrNight}` },
    99: { desc: 'Thunderstorm with heavy hail', icon: `11${dayOrNight}` }
  };
  return conditions[code] || { desc: 'Unknown', icon: `01${dayOrNight}` };
};

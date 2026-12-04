import type { NearbyCity } from "../types";

export const DEFAULT_CITY = "Vinnytsia";

export const REGIONAL_CITIES: NearbyCity[] = [
  { name: "Vinnytsia", uk: "Вінниця", lat: 49.2328, lon: 28.481 },
  { name: "Kyiv", uk: "Київ", lat: 50.4501, lon: 30.5234 },
  { name: "Lviv", uk: "Львів", lat: 49.8397, lon: 24.0297 },
  { name: "Odesa", uk: "Одеса", lat: 46.4825, lon: 30.7233 },
  { name: "Kharkiv", uk: "Харків", lat: 49.9935, lon: 36.2304 },
  { name: "Dnipro", uk: "Дніпро", lat: 48.4647, lon: 35.0462 },
  { name: "Zhytomyr", uk: "Житомир", lat: 50.2547, lon: 28.6587 },
  { name: "Khmelnytskyi", uk: "Хмельницький", lat: 49.4229, lon: 26.9871 },
  { name: "Cherkasy", uk: "Черкаси", lat: 49.4444, lon: 32.0598 },
  { name: "Poltava", uk: "Полтава", lat: 49.5883, lon: 34.5514 },
  { name: "Chernivtsi", uk: "Чернівці", lat: 48.2915, lon: 25.9403 },
  { name: "Ivano-Frankivsk", uk: "Івано-Франківськ", lat: 48.9226, lon: 24.7111 },
  { name: "Ternopil", uk: "Тернопіль", lat: 49.5535, lon: 25.5948 },
  { name: "Rivne", uk: "Рівне", lat: 50.6199, lon: 26.2516 },
  { name: "Lutsk", uk: "Луцьк", lat: 50.7472, lon: 25.3254 },
  { name: "Uzhhorod", uk: "Ужгород", lat: 48.6208, lon: 22.2879 },
  { name: "Mykolaiv", uk: "Миколаїв", lat: 46.975, lon: 31.9946 },
  { name: "Kropyvnytskyi", uk: "Кропивницький", lat: 48.5079, lon: 32.2623 },
  { name: "Zaporizhzhia", uk: "Запоріжжя", lat: 47.8388, lon: 35.1396 },
  { name: "Chernihiv", uk: "Чернігів", lat: 51.4982, lon: 31.2893 },
  { name: "Sumy", uk: "Суми", lat: 50.9077, lon: 34.7981 },
  { name: "Kherson", uk: "Херсон", lat: 46.6354, lon: 32.6169 },
  { name: "Bila Tserkva", uk: "Біла Церква", lat: 49.8094, lon: 30.1121 },
  { name: "Uman", uk: "Умань", lat: 48.7484, lon: 30.2229 },
  { name: "Kamianets-Podilskyi", uk: "Кам'янець-Подільський", lat: 48.6845, lon: 26.5853 },
  { name: "Warsaw", uk: "Варшава", lat: 52.2297, lon: 21.0122 },
  { name: "Krakow", uk: "Краків", lat: 50.0647, lon: 19.945 },
  { name: "Gdansk", uk: "Гданськ", lat: 54.352, lon: 18.6466 },
  { name: "Wroclaw", uk: "Вроцлав", lat: 51.1079, lon: 17.0385 },
  { name: "Berlin", uk: "Берлін", lat: 52.52, lon: 13.405 },
  { name: "Munich", uk: "Мюнхен", lat: 48.1351, lon: 11.582 },
  { name: "Hamburg", uk: "Гамбург", lat: 53.5511, lon: 9.9937 },
  { name: "Frankfurt", uk: "Франкфурт", lat: 50.1109, lon: 8.6821 },
  { name: "Prague", uk: "Прага", lat: 50.0755, lon: 14.4378 },
  { name: "Brno", uk: "Брно", lat: 49.1951, lon: 16.6068 },
  { name: "Ostrava", uk: "Острава", lat: 49.8209, lon: 18.2625 },
  { name: "Nicosia", uk: "Нікосія", lat: 35.1856, lon: 33.3823 },
  { name: "Limassol", uk: "Лімасол", lat: 34.7071, lon: 33.0226 },
  { name: "Larnaca", uk: "Ларнака", lat: 34.9229, lon: 33.6233 },
  { name: "Paphos", uk: "Пафос", lat: 34.7754, lon: 32.4245 },
];

export function searchCities(query: string, limit = 6): NearbyCity[] {
  const q = query.trim().toLowerCase();
  if (q.length === 0) return [];
  const starts: NearbyCity[] = [];
  const contains: NearbyCity[] = [];
  for (const city of REGIONAL_CITIES) {
    const name = city.name.toLowerCase();
    const ukName = city.uk.toLowerCase();
    if (name.startsWith(q) || ukName.startsWith(q)) {
      starts.push(city);
    } else if (name.includes(q) || ukName.includes(q)) {
      contains.push(city);
    }
  }
  return [...starts, ...contains].slice(0, limit);
}

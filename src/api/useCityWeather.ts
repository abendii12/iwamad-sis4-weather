import { useQuery } from '@tanstack/react-query';
import { getCurrentWeather, searchCity } from './weather';

export function useCityWeather(name: string) {
  return useQuery({
    queryKey: ['weather', name.trim().toLowerCase()],
    queryFn: async () => {
      const city = await searchCity(name.trim());
      const current = await getCurrentWeather(city.latitude, city.longitude);
      return { city, current };
    },
    staleTime: 5 * 60 * 1000,
    retry: (count, error) => error.message !== 'City not found' && count < 2,
    networkMode: 'always',
  });
}
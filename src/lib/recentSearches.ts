export const MAX_RECENT = 5;

export function addRecent(list: string[], city: string): string[] {
  const others = list.filter((item) => item.toLowerCase() !== city.toLowerCase());
  return [city, ...others].slice(0, MAX_RECENT);
}

export function removeRecent(list: string[], city: string): string[] {
  return list.filter((item) => item.toLowerCase() !== city.toLowerCase());
}

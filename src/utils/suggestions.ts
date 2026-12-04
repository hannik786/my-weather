import type { CitySuggestion, GeoResultDTO, NearbyCity } from "../types";

export function geoToSuggestion(result: GeoResultDTO): CitySuggestion {
  const label = result.local_names?.uk ?? result.name;
  const parts = [
    label !== result.name ? result.name : null,
    result.state ?? null,
    result.country,
  ].filter((part): part is string => part !== null);
  return {
    key: `${result.name}-${result.state ?? ""}-${result.country}-${result.lat}-${result.lon}`,
    label,
    sub: parts.join(", "),
    query: `${result.name},${result.country}`,
  };
}

export function localToSuggestion(city: NearbyCity): CitySuggestion {
  return { key: city.name, label: city.uk, sub: city.name, query: city.name };
}

export function uniqueSuggestions(items: CitySuggestion[]): CitySuggestion[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const id = `${item.label}|${item.sub}`;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

export function suggestionName(item: CitySuggestion): string {
  return item.query.split(",")[0];
}

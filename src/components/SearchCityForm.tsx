import { useEffect, useState, type KeyboardEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { z } from "zod";
import { searchGeoCities } from "../api/weatherApi";
import { searchCities } from "../data/cities";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import type { CitySuggestion } from "../types";
import {
  geoToSuggestion,
  localToSuggestion,
  suggestionName,
  uniqueSuggestions,
} from "../utils/suggestions";

const searchSchema = z.object({
  city: z
    .string()
    .trim()
    .min(2, "Введіть щонайменше 2 символи")
    .max(60, "Назва занадто довга")
    .regex(
      /^[\p{L}\s'.-]+$/u,
      "Лише літери, пробіли, дефіс та апостроф",
    ),
});

type SearchValues = z.infer<typeof searchSchema>;

interface SearchCityFormProps {
  resolvedCity: string | undefined;
}

export function SearchCityForm({ resolvedCity }: SearchCityFormProps) {
  "use no memo";

  const queryClient = useQueryClient();
  const [, setSearchParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SearchValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: { city: "" },
  });

  useEffect(() => {
    if (resolvedCity) {
      reset({ city: resolvedCity });
    }
  }, [resolvedCity, reset]);

  const cityValue = watch("city") ?? "";
  const debounced = useDebouncedValue(cityValue.trim(), 300);

  const geo = useQuery({
    queryKey: ["geo", "suggest", debounced.toLowerCase()],
    queryFn: () => searchGeoCities(debounced),
    enabled: open && debounced.length >= 2,
    staleTime: 1000 * 60 * 10,
    retry: false,
  });

  const apiSuggestions = uniqueSuggestions((geo.data ?? []).map(geoToSuggestion));
  const localSuggestions = searchCities(cityValue).map(localToSuggestion);
  const suggestions =
    apiSuggestions.length > 0 && debounced === cityValue.trim()
      ? apiSuggestions
      : localSuggestions;
  const isExact =
    suggestions.length === 1 &&
    suggestionName(suggestions[0]).toLowerCase() === cityValue.trim().toLowerCase();
  const showList = open && suggestions.length > 0 && !isExact;

  const { onChange, onBlur, ...cityField } = register("city");

  const onSubmit = (values: SearchValues) => {
    setOpen(false);
    setSearchParams({ city: values.city.trim() });
  };

  const selectSuggestion = (suggestion: CitySuggestion) => {
    setValue("city", suggestionName(suggestion));
    setSearchParams({ city: suggestion.query });
    setOpen(false);
    setActive(-1);
  };

  const handleMyLocation = () => {
    void queryClient.invalidateQueries({ queryKey: ["geolocation"] });
    setOpen(false);
    setSearchParams({});
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!showList) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      selectSuggestion(suggestions[active]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="search-form__row">
        <div className="search-form__field">
          <input
            type="search"
            className="search-form__input"
            placeholder="Пошук міста"
            aria-label="Місто"
            aria-invalid={errors.city ? "true" : "false"}
            aria-autocomplete="list"
            aria-expanded={showList}
            aria-controls="city-suggestions"
            role="combobox"
            autoComplete="off"
            {...cityField}
            onChange={(event) => {
              void onChange(event);
              setOpen(true);
              setActive(-1);
            }}
            onBlur={(event) => {
              void onBlur(event);
              setOpen(false);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
          />
          {showList && (
            <ul id="city-suggestions" className="suggest" role="listbox">
              {suggestions.map((suggestion, index) => (
                <li
                  key={suggestion.key}
                  role="option"
                  aria-selected={index === active}
                  className={
                    index === active
                      ? "suggest__item suggest__item--active"
                      : "suggest__item"
                  }
                  onMouseDown={(event) => {
                    event.preventDefault();
                    selectSuggestion(suggestion);
                  }}
                >
                  <span>{suggestion.label}</span>
                  <span className="suggest__sub">{suggestion.sub}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={handleMyLocation}
          title="Моє місто"
          aria-label="Моє місто"
        >
          <svg
            className="btn__icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
          </svg>
          <span className="btn__label">Моє місто</span>
        </button>
        <button type="submit" className="btn" disabled={isSubmitting}>
          Знайти
        </button>
      </div>
      {errors.city && (
        <span className="search-form__error">⚠️ {errors.city.message}</span>
      )}
    </form>
  );
}

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "react-router";
import { z } from "zod";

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

  const [, setSearchParams] = useSearchParams();
  const {
    register,
    handleSubmit,
    reset,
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

  const onSubmit = (values: SearchValues) => {
    setSearchParams({ city: values.city.trim() });
  };

  return (
    <form className="search-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="search-form__row">
        <input
          type="search"
          className="search-form__input"
          placeholder="Пошук міста"
          aria-label="Місто"
          aria-invalid={errors.city ? "true" : "false"}
          autoComplete="off"
          {...register("city")}
        />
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

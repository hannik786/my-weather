import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { RouteError } from "./components/RouteError";
import { TodayPage } from "./pages/TodayPage";
import { ForecastPage } from "./pages/ForecastPage";
import { NotFoundPage } from "./pages/NotFoundPage";

const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: RootLayout,
      ErrorBoundary: RouteError,
      children: [
        { index: true, Component: TodayPage },
        { path: "forecast", Component: ForecastPage },
        { path: "*", Component: NotFoundPage },
      ],
    },
  ],
  { basename },
);

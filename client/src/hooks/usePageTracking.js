import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "../lib/analytics";

/**
 * Хук для автоматичного відстеження змін маршрутів
 * Використовується в App.jsx для відстеження всіх переглядів сторінок
 */
export const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    // Відстежуємо перегляд сторінки при зміні маршруту
    trackPageView(location.pathname + location.search);
  }, [location]);
};

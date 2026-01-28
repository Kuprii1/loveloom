// Google Analytics 4 (GA4) утиліта
// Використовує gtag для відстеження подій та переглядів сторінок

/**
 * Ініціалізує Google Analytics
 * @param {string} measurementId - GA4 Measurement ID (формат: G-XXXXXXXXXX)
 */
export const initGA = (measurementId) => {
  if (!measurementId) {
    console.warn("Google Analytics Measurement ID не вказано");
    return;
  }

  // Додаємо скрипт Google Analytics
  const script1 = document.createElement("script");
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  // Ініціалізуємо gtag
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag("js", new Date());
  gtag("config", measurementId, {
    send_page_view: false, // Відключаємо автоматичне відстеження, щоб контролювати вручну
  });

  console.log("Google Analytics ініціалізовано");
};

/**
 * Відстежує перегляд сторінки
 * @param {string} pagePath - Шлях сторінки
 * @param {string} pageTitle - Заголовок сторінки
 */
export const trackPageView = (pagePath, pageTitle = "") => {
  if (typeof window.gtag === "undefined") {
    return;
  }

  window.gtag("event", "page_view", {
    page_path: pagePath,
    page_title: pageTitle || document.title,
  });
};

/**
 * Відстежує подію
 * @param {string} eventName - Назва події
 * @param {object} eventParams - Параметри події
 */
export const trackEvent = (eventName, eventParams = {}) => {
  if (typeof window.gtag === "undefined") {
    return;
  }

  window.gtag("event", eventName, eventParams);
};

/**
 * Відстежує реєстрацію користувача
 * @param {string} method - Метод реєстрації (email, google, тощо)
 */
export const trackSignUp = (method = "email") => {
  trackEvent("sign_up", {
    method,
  });
};

/**
 * Відстежує вхід користувача
 * @param {string} method - Метод входу
 */
export const trackLogin = (method = "email") => {
  trackEvent("login", {
    method,
  });
};

/**
 * Відстежує свайп вправо (лайк)
 */
export const trackSwipeRight = () => {
  trackEvent("swipe_right", {
    action: "like",
  });
};

/**
 * Відстежує свайп вліво (пропуск)
 */
export const trackSwipeLeft = () => {
  trackEvent("swipe_left", {
    action: "pass",
  });
};

/**
 * Відстежує новий матч
 */
export const trackNewMatch = () => {
  trackEvent("new_match", {
    action: "match",
  });
};

/**
 * Відстежує відправку повідомлення
 */
export const trackMessageSent = () => {
  trackEvent("message_sent", {
    action: "send_message",
  });
};

/**
 * Відстежує блокування користувача
 */
export const trackUserBlocked = () => {
  trackEvent("user_blocked", {
    action: "block",
  });
};

/**
 * Відстежує оновлення профілю
 */
export const trackProfileUpdate = () => {
  trackEvent("profile_update", {
    action: "update",
  });
};

/**
 * Відстежує відкриття чату
 * @param {string} matchId - ID матчу
 */
export const trackChatOpened = (matchId) => {
  trackEvent("chat_opened", {
    match_id: matchId,
  });
};

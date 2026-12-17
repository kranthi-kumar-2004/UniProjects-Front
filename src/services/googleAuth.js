let initialized = false;
let currentCallback = null;

export const initializeGoogle = (callback) => {
  currentCallback = callback;

  if (!window.google?.accounts?.id) {
    return false;
  }

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  if (!clientId) {
    throw new Error("Google Client ID is missing.");
  }

  if (!initialized) {
    window.google.accounts.id.initialize({
      client_id: clientId,

      callback: (response) => {
        currentCallback?.(response);
      },

      auto_select: false,
      cancel_on_tap_outside: true,
    });

    initialized = true;
  }

  return true;
};

export const renderGoogleButton = (element) => {
  if (!window.google?.accounts?.id || !element) {
    return;
  }

  element.innerHTML = "";

  window.google.accounts.id.renderButton(element, {
    theme: "outline",
    size: "large",
    shape: "pill",
    text: "continue_with",
    width: Math.min(
      element.parentElement?.clientWidth || 350,
      350
    ),
  });
};
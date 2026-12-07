(() => {
  const getTargets = () => {
    const availability = [...document.querySelectorAll('[class*="left-[-2%]"]')];
    const care = [...document.querySelectorAll('[class*="-bottom-7"]')];
    const ticker = [...document.querySelectorAll('[class*="w-max"]')];
    const placeholders = [...document.querySelectorAll(".animate-pulse")];
    return { availability, care, ticker, placeholders };
  };

  const establishStaticState = () => {
    const { availability, care, ticker, placeholders } = getTargets();

    placeholders.forEach((element) => {
      element.classList.remove("animate-pulse");
      element.getAnimations().forEach((animation) => animation.cancel());
    });

    [...availability, ...care, ...ticker].forEach((element) => {
      element.style.transform = "none";
      element.style.opacity = "1";
      element.style.transition = "none";
      element.getAnimations().forEach((animation) => animation.cancel());
    });
  };

  const schedule = [100, 500, 2500, 10000, 32000];

  const start = () => {
    establishStaticState();
    schedule.forEach((delay) => window.setTimeout(establishStaticState, delay));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();

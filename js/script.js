document.documentElement.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// 复用的观察函数：元素第一次进入视口时执行回调。
function observeOnce(targets, callback, options = { threshold: 0.2 }) {
  const elements = Array.isArray(targets) ? targets : Array.from(targets);

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    elements.forEach((element) => callback(element));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      callback(entry.target);
      observer.unobserve(entry.target);
    });
  }, options);

  elements.forEach((element) => observer.observe(element));
}

function loadingScreen() {
  const screen = document.querySelector(".loading-screen");
  if (!screen) return;

  const hideScreen = () => screen.classList.add("is-hidden");

  if (reduceMotion.matches) {
    hideScreen();
    return;
  }

  window.setTimeout(hideScreen, 850);
}

// 给页面主要模块添加一次性的滚动淡入效果。
function scrollAnimation() {
  const revealGroups = [
    { selector: ".hero h1, .hero-text", delay: 100 },
    { selector: ".status-console", delay: 0 },
    { selector: ".about-layout", delay: 0 },
    { selector: ".capabilities .section-heading, .feature-card", delay: 80 },
    { selector: ".fields .section-heading, .field-item", delay: 70 },
    { selector: ".assistant-window", delay: 0 },
    { selector: ".future-panel", delay: 0 },
    { selector: ".timeline-item", delay: 120 }
  ];

  const revealElements = [];

  revealGroups.forEach((group) => {
    document.querySelectorAll(group.selector).forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${index * group.delay}ms`);
      revealElements.push(element);
    });
  });

  observeOnce(revealElements, (element) => {
    element.classList.add("is-visible");
  }, { threshold: 0.14 });
}

// 用 requestAnimationFrame 做数字增长，不使用无限定时器。
function animateNumber(element, target, suffix) {
  const duration = 1000;
  const startTime = performance.now();

  function updateNumber(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${Math.round(target * easedProgress)}${suffix}`;

    if (progress < 1) requestAnimationFrame(updateNumber);
  }

  requestAnimationFrame(updateNumber);
}

function counterAnimation() {
  const stats = document.querySelector(".hero-stats");
  if (!stats) return;

  function startStatAnimations() {
    stats.querySelectorAll("dt").forEach((stat) => {
      const value = stat.textContent.trim();
      if (value.includes("/")) return;

      const match = value.match(/^(\d+)(.*)$/);
      if (!match) return;

      const target = Number(match[1]);
      const suffix = match[2];

      if (reduceMotion.matches) {
        stat.textContent = value;
        return;
      }

      stat.textContent = `0${suffix}`;
      animateNumber(stat, target, suffix);
    });
  }

  observeOnce([stats], startStatAnimations, { threshold: 0.45 });
}

// 系统状态面板进入视口后，让数据条增长到目标宽度。
function statusPanelAnimation() {
  const statusConsole = document.querySelector(".status-console");
  if (!statusConsole) return;

  observeOnce([statusConsole], (element) => {
    element.classList.add("is-active");
  }, { threshold: 0.3 });
}

// 模拟 AI 回复逐字输入，不连接真实 AI 服务。
function aiChatAnimation() {
  const textElement = document.querySelector(".typing-text");
  const assistantWindow = document.querySelector(".assistant-window");
  if (!textElement || !assistantWindow) return;

  const fullText = textElement.textContent.trim();

  if (reduceMotion.matches) {
    textElement.textContent = fullText;
    return;
  }

  textElement.textContent = "";

  function typeText() {
    let index = 0;
    textElement.classList.add("is-typing");

    function writeNextCharacter() {
      textElement.textContent = fullText.slice(0, index + 1);
      index += 1;

      if (index < fullText.length) {
        window.setTimeout(writeNextCharacter, 34);
      } else {
        textElement.classList.remove("is-typing");
      }
    }

    writeNextCharacter();
  }

  observeOnce([assistantWindow], typeText, { threshold: 0.35 });
}

// 滚动时更新导航高亮和返回顶部按钮。
function navigationHighlight() {
  const header = document.querySelector(".site-header");
  const sectionIds = ["about", "capabilities", "fields", "future"];
  const sections = sectionIds.map((id) => document.getElementById(id));
  const navLinks = Array.from(document.querySelectorAll("#primary-nav a"));
  const backToTop = document.querySelector(".back-to-top");
  let scrollFrameRequested = false;

  function updateNavigation() {
    const readingLine = (header?.offsetHeight || 0) + window.innerHeight * 0.3;
    let activeId = "";

    sections.forEach((section) => {
      if (section && section.getBoundingClientRect().top <= readingLine) {
        activeId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    backToTop?.classList.toggle("is-visible", window.scrollY > 480);
    scrollFrameRequested = false;
  }

  function handleScroll() {
    if (scrollFrameRequested) return;

    scrollFrameRequested = true;
    requestAnimationFrame(updateNavigation);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", handleScroll);
  updateNavigation();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion.matches ? "auto" : "smooth"
    });
  });
}

// 手机端菜单：点击、链接跳转和 Escape 都可以关闭。
function mobileMenu() {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("#primary-nav");
  const navLinks = Array.from(document.querySelectorAll("#primary-nav a"));
  if (!navToggle || !navMenu) return;

  function closeMenu() {
    navToggle.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("is-open");
  }

  navToggle.addEventListener("click", () => {
    const willOpen = navToggle.getAttribute("aria-expanded") !== "true";
    navToggle.setAttribute("aria-expanded", String(willOpen));
    navMenu.classList.toggle("is-open", willOpen);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    const menuIsOpen = navToggle.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && menuIsOpen) {
      closeMenu();
      navToggle.focus();
    }
  });
}

// 桌面端首屏视觉元素跟随鼠标轻微移动。
function parallaxEffect() {
  const hero = document.querySelector(".hero");
  const visual = document.querySelector(".hero-visual");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!hero || !visual || !canHover || reduceMotion.matches) return;

  let frameRequested = false;
  let nextX = 0;
  let nextY = 0;

  function applyParallax() {
    visual.style.setProperty("--parallax-x", `${nextX}px`);
    visual.style.setProperty("--parallax-y", `${nextY}px`);
    frameRequested = false;
  }

  hero.addEventListener("mousemove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;

    nextX = Math.max(-15, Math.min(15, relativeX * 30));
    nextY = Math.max(-15, Math.min(15, relativeY * 30));

    if (!frameRequested) {
      frameRequested = true;
      requestAnimationFrame(applyParallax);
    }
  });

  hero.addEventListener("mouseleave", () => {
    nextX = 0;
    nextY = 0;
    requestAnimationFrame(applyParallax);
  });
}

// 桌面端能力卡片局部光晕跟随鼠标。
function cardGlow() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover || reduceMotion.matches) return;

  document.querySelectorAll(".feature-card").forEach((card) => {
    let frameRequested = false;
    let glowX = "50%";
    let glowY = "50%";

    function updateGlow() {
      card.style.setProperty("--glow-x", glowX);
      card.style.setProperty("--glow-y", glowY);
      frameRequested = false;
    }

    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      glowX = `${event.clientX - bounds.left}px`;
      glowY = `${event.clientY - bounds.top}px`;

      if (!frameRequested) {
        frameRequested = true;
        requestAnimationFrame(updateGlow);
      }
    });

    card.addEventListener("pointerleave", () => {
      glowX = "50%";
      glowY = "50%";
      requestAnimationFrame(updateGlow);
    });
  });
}

loadingScreen();
scrollAnimation();
counterAnimation();
statusPanelAnimation();
aiChatAnimation();
navigationHighlight();
mobileMenu();
parallaxEffect();
cardGlow();

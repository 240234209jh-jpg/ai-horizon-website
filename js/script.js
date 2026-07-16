document.documentElement.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const CONTACT_EMAIL = "";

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

// 给页面主要模块添加一次性的滚动淡入效果。
function scrollAnimation() {
  const revealGroups = [
    { selector: ".hero h1, .hero-text, .hero-points, .hero-actions, .hero-stats", delay: 90 },
    { selector: ".status-console", delay: 0 },
    { selector: ".capabilities .section-heading, .feature-card", delay: 80 },
    { selector: ".enterprise-value .section-heading, .enterprise-value-card", delay: 80 },
    { selector: ".workspace .section-heading, .workspace-preview, .workspace-tab, .workspace-asset", delay: 80 },
    { selector: ".fields .section-heading, .field-item", delay: 70 },
    { selector: ".deployment .section-heading, .deployment-card", delay: 80 },
    { selector: ".business-value .section-heading, .value-card", delay: 80 },
    { selector: ".about-layout", delay: 0 },
    { selector: ".future-panel, .faq-item", delay: 70 },
    { selector: ".assistant-window, .contact-form", delay: 0 }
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

// 滚动时更新导航高亮和返回顶部按钮。
function navigationHighlight() {
  const header = document.querySelector(".site-header");
  const sectionIds = ["capabilities", "workspace", "fields", "deployment", "future"];
  const sections = sectionIds.map((id) => document.getElementById(id));
  const navLinks = Array.from(document.querySelectorAll("#primary-nav a"));
  const backToTop = document.querySelector(".back-to-top");
  let scrollFrameRequested = false;
  let clickedActiveHref = "";
  let clickedActiveUntil = 0;

  function setActiveLink(activeId) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateNavigation() {
    const readingLine = (header?.offsetHeight || 0) + window.innerHeight * 0.3;
    let activeId = "";

    sections.forEach((section) => {
      if (section && section.getBoundingClientRect().top <= readingLine) {
        activeId = section.id;
      }
    });

    if (clickedActiveHref && performance.now() < clickedActiveUntil) {
      activeId = clickedActiveHref.replace("#", "");
    }

    setActiveLink(activeId);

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

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      clickedActiveHref = link.getAttribute("href") || "";
      clickedActiveUntil = performance.now() + 1600;
      setActiveLink(clickedActiveHref.replace("#", ""));
    });
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion.matches ? "auto" : "smooth"
    });
  });
}

// 工作台场景切换：支持鼠标点击和键盘方向键。
function workspaceTabs() {
  const tabs = Array.from(document.querySelectorAll("[data-workspace-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-workspace-panel]"));
  if (!tabs.length || !panels.length) return;

  function activateTab(tab) {
    const target = tab.dataset.workspaceTab;

    tabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel) => {
      const isActive = panel.dataset.workspacePanel === target;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });
  }

  tabs.forEach((tab, index) => {
    tab.tabIndex = tab.classList.contains("is-active") ? 0 : -1;

    tab.addEventListener("click", () => activateTab(tab));

    tab.addEventListener("keydown", (event) => {
      const nextKeys = ["ArrowRight", "ArrowDown"];
      const previousKeys = ["ArrowLeft", "ArrowUp"];
      if (!nextKeys.includes(event.key) && !previousKeys.includes(event.key)) return;

      event.preventDefault();
      const direction = nextKeys.includes(event.key) ? 1 : -1;
      const nextIndex = (index + direction + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      activateTab(tabs[nextIndex]);
    });
  });
}

// FAQ 手风琴：一次只展开一个问题。
function faqAccordion() {
  const buttons = Array.from(document.querySelectorAll("[data-faq-button]"));
  if (!buttons.length) return;

  function setItem(button, shouldOpen) {
    const answer = document.getElementById(button.getAttribute("aria-controls"));
    if (!answer) return;

    button.setAttribute("aria-expanded", String(shouldOpen));
    answer.hidden = !shouldOpen;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const willOpen = button.getAttribute("aria-expanded") !== "true";

      buttons.forEach((item) => setItem(item, false));
      setItem(button, willOpen);
    });
  });
}

// 纯前端预约表单演示：只校验和整理信息，不发送到服务器。
function consultationForm() {
  const form = document.querySelector("#consultation-form");
  if (!form) return;

  const status = form.querySelector("#contact-form-status");
  const submitButton = form.querySelector("[type='submit']");
  const mailButton = form.querySelector("[data-mail-button]");
  let lastMailBody = "";

  const fields = {
    name: form.elements.name,
    company: form.elements.company,
    email: form.elements.email,
    phone: form.elements.phone,
    scenario: form.elements.scenario,
    message: form.elements.message,
    privacy: form.elements.privacy
  };

  function setStatus(message, type = "info") {
    status.textContent = message;
    status.classList.remove("is-success", "is-error", "is-info");
    status.classList.add(`is-${type}`);
  }

  function setError(field, message) {
    const error = document.getElementById(`${field.id}-error`);
    const wrapper = field.closest(".form-field") || field.closest(".form-check");

    field.setAttribute("aria-invalid", message ? "true" : "false");
    wrapper?.classList.toggle("has-error", Boolean(message));
    if (error) error.textContent = message;
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validateForm() {
    let isValid = true;

    Object.values(fields).forEach((field) => {
      if (field && field.type !== "checkbox") setError(field, "");
    });
    setError(fields.privacy, "");

    if (!fields.name.value.trim()) {
      setError(fields.name, "请输入姓名。");
      isValid = false;
    }

    if (!fields.company.value.trim()) {
      setError(fields.company, "请输入公司名称。");
      isValid = false;
    }

    if (!fields.email.value.trim()) {
      setError(fields.email, "请输入工作邮箱。");
      isValid = false;
    } else if (!validateEmail(fields.email.value.trim())) {
      setError(fields.email, "请输入有效的邮箱地址。");
      isValid = false;
    }

    if (!fields.scenario.value) {
      setError(fields.scenario, "请选择希望了解的业务场景。");
      isValid = false;
    }

    if (!fields.privacy.checked) {
      setError(fields.privacy, "请确认信息用途后再提交。");
      isValid = false;
    }

    if (!isValid) {
      setStatus("请检查表单中标记的问题。", "error");
    }

    return isValid;
  }

  function getScenarioText() {
    return fields.scenario.options[fields.scenario.selectedIndex]?.textContent || "";
  }

  function buildMailBody() {
    const lines = [
      "AI Horizon 演示咨询需求",
      "",
      `姓名：${fields.name.value.trim()}`,
      `公司名称：${fields.company.value.trim()}`,
      `工作邮箱：${fields.email.value.trim()}`,
      `联系电话：${fields.phone.value.trim() || "未填写"}`,
      `业务场景：${getScenarioText()}`,
      `补充需求：${fields.message.value.trim() || "未填写"}`
    ];

    return lines.join("\n");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    mailButton.classList.add("is-hidden");

    if (!validateForm()) return;

    submitButton.disabled = true;
    submitButton.textContent = "正在整理...";
    setStatus("正在整理表单信息...", "info");

    window.setTimeout(() => {
      lastMailBody = buildMailBody();
      submitButton.disabled = false;
      submitButton.textContent = submitButton.dataset.submitLabel || "提交预约需求";
      setStatus("需求信息已填写完成。当前为前端演示版本，正式上线时将接入企业邮箱或表单服务。", "success");

      if (CONTACT_EMAIL) {
        mailButton.classList.remove("is-hidden");
      } else {
        mailButton.classList.add("is-hidden");
        setStatus("需求信息已填写完成。当前为前端演示版本，正式上线时将接入企业邮箱或表单服务。联系邮箱将在正式上线前配置。", "success");
      }
    }, reduceMotion.matches ? 0 : 450);
  });

  mailButton.addEventListener("click", () => {
    if (!CONTACT_EMAIL || !lastMailBody) return;

    const subject = encodeURIComponent("AI Horizon 演示咨询需求");
    const body = encodeURIComponent(lastMailBody);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  });

  Object.values(fields).forEach((field) => {
    if (!field || field.type === "checkbox") return;
    field.addEventListener("input", () => setError(field, ""));
  });

  fields.privacy.addEventListener("change", () => setError(fields.privacy, ""));
}

// 手机端菜单：点击、链接跳转和 Escape 都可以关闭。
function mobileMenu() {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("#primary-nav");
  const navLinks = Array.from(document.querySelectorAll("#primary-nav a"));
  const mobileQuery = window.matchMedia("(max-width: 820px)");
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

  function handleViewportChange(event) {
    if (!event.matches) closeMenu();
  }

  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener("change", handleViewportChange);
  } else {
    mobileQuery.addListener(handleViewportChange);
  }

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

scrollAnimation();
counterAnimation();
statusPanelAnimation();
navigationHighlight();
workspaceTabs();
faqAccordion();
consultationForm();
mobileMenu();
parallaxEffect();
cardGlow();

(() => {
  const homeView = document.getElementById("view-home");
  const guideView = document.getElementById("view-guide");
  const paymentView = document.getElementById("view-payment");
  const bonusesView = document.getElementById("view-bonuses");
  const termsView = document.getElementById("view-terms");
  const privacyView = document.getElementById("view-privacy");
  const pdnView = document.getElementById("view-pdn");
  const macView = document.getElementById("view-mac");
  const openwrtView = document.getElementById("view-openwrt");
  if (!homeView || !guideView || !paymentView || !bonusesView || !termsView || !privacyView || !pdnView || !macView || !openwrtView) return;
  const viewMap = {
    home: homeView,
    guide: guideView,
    payment: paymentView,
    bonuses: bonusesView,
    terms: termsView,
    privacy: privacyView,
    pdn: pdnView,
    mac: macView,
    openwrt: openwrtView,
    ios: document.getElementById("view-ios"),
    testflight: document.getElementById("view-testflight"),
  };
  const HASH_VIEWS = ["guide", "payment", "bonuses", "terms", "privacy", "pdn", "mac", "openwrt", "ios", "testflight"];

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let switching = false;
  const demoControllers = new Map();
  const ANIM_EN = {
    "Меню слева → «Бонусы» — реферальная ссылка": "Left menu → Bonuses — referral link",
    "Меню слева → «Бонусы» — промокод": "Left menu → Bonuses — promo code",
    "Проверяем промокод": "Check the promo code",
    "Необязательно": "Optional",
    "Ожидание канала…": "Waiting for channel…",
    "Подключение… подождите": "Connecting… please wait",
    "Каналу нужно пару секунд, чтобы подготовиться": "The channel needs a few seconds to prepare",
    "Готово — теперь можно войти или зарегистрироваться": "Done - now you can sign in or register",
    "Войти": "Sign in",
    "Зарегистрироваться": "Register",
    "Переключаемся на регистрацию": "Switching to registration",
    "Введите email": "Enter email",
    "Придумайте пароль": "Create password",
    "Промокод или реферальный код — необязательно": "Promo or referral code is optional",
    "Откройте письмо и подтвердите email": "Open email and confirm your account",
    "Тот же экран — переключаемся на «Войти»": "Same screen - switch to \"Sign in\"",
    "Введите email аккаунта": "Enter account email",
    "И пароль": "And password",
    "Готово — открывается главный экран": "Done - opening main screen",
    "Вход…": "Signing in…",
    "Отключено": "Disconnected",
    "Так выглядит главный экран после входа": "This is the main screen after sign-in",
    "Нажатие тумблера включает VPN": "Tapping the switch turns VPN on",
    "Подключение…": "Connecting…",
    "Подключено": "Connected",
    "Подключено — трафик идёт через VPN": "Connected - traffic goes through VPN",
    "Повторное нажатие отключает VPN": "Second tap turns VPN off",
    "Как на сервере": "As on server",
    "сервер 1": "server 1",
    "● Сервер 1": "● Server 1",
    "○ Сервер 2": "○ Server 2",
    "○ Сервер 3": "○ Server 3",
    "Главный экран: тумблер и меню слева": "Main screen: switch and left menu",
    "Меню слева: DNS и выбор сервера": "Left menu: DNS and server selection",
    "Меню → DNS: «Как на сервере» или «Свой DNS»": "Menu → DNS: \"As on server\" or \"Custom DNS\"",
    "Свой DNS: до 3 адресов через запятую": "Custom DNS: up to 3 addresses separated by commas",
    "Подтверждение: «Использовать свой DNS»": "Confirm: \"Use custom DNS\"",
    "Применить? Смена DNS после переподключения": "Apply? DNS changes after reconnect",
    "Свой DNS": "Custom DNS",
    "Меню → Выбор сервера: Сервер 1 / 2 / 3": "Menu → Server selection: Server 1 / 2 / 3",
    "○ Сервер 1": "○ Server 1",
    "● Сервер 2": "● Server 2",
    "Сервер 2 выбран; примените и переподключите VPN": "Server 2 selected; apply and reconnect VPN",
    "сервер 2": "server 2",
    "Главный экран: включаем VPN": "Main screen: turning VPN on",
    "VPN подключён с новыми параметрами": "VPN connected with new settings",
    "Выключаем тем же тумблером": "Turn off with the same switch",
    "ЧС: выбранные мимо VPN": "BL: selected apps bypass VPN",
    "Меню слева → «Исключения»": "Left menu → \"Exclusions\"",
    "Открываем исключения": "Opening exclusions",
    "Приложения: режим ЧС или БС": "Apps: BL or WL mode",
    "БС: только выбранные через VPN": "WL: only selected apps use VPN",
    "«Выделить все» отмечает сразу весь список приложений": "\"Select all\" marks the full app list",
    "Снимаем галку — все приложения снова без отметки": "Uncheck to clear all app marks again",
    "Дальше можно отметить приложения по одному": "Then mark apps one by one",
    "Переключаемся на вкладку «Сайты»": "Switching to \"Websites\" tab",
    "Здесь добавляются домены и IP, которые идут мимо VPN": "Add domains and IPs here that bypass VPN",
    "Меню слева → «Подписка»": "Left menu → \"Subscription\"",
    "Открываем раздел подписки": "Opening subscription section",
    "Выбираем тариф": "Choose a plan",
    "Подписка активна — можно оплатить заранее": "An active subscription can be prepaid",
    "Нажимаем «Оплатить заранее»": "Tap Pay in advance",
    "Выбираем 5 устройств": "Choose 5 devices",
    "Проверяем перенос остатка и сумму": "Check the carried balance and amount",
    "Подтверждаем переход в платёжную систему": "Confirm and open the payment system",
    "Ждём подтверждения оплаты": "Waiting for payment confirmation",
    "Оплата прошла успешно": "Payment successful",
    "Введите код": "Enter code",
    "Меню слева → «Бонусы» — рефералка и промокоды": "Left menu → \"Bonuses\" - referrals and promo codes",
    "Открываем бонусную программу": "Opening bonus program",
    "Копируем ссылку и отправляем другу": "Copy link and send to a friend",
    "Или проверяем промокод": "Or check promo code",
    "Скидка применена к тарифу": "Discount applied to plan",
    "VPN онлайн: 1 из 2": "VPN online: 1 of 2",
    "Сессия — вход с устройства. До 3 одновременно": "Session is a device sign-in. Up to 3 simultaneously",
    "Меню слева → «Сессии»": "Left menu → \"Sessions\"",
    "Зелёная точка — VPN онлайн на этом устройстве": "Green dot means VPN is online on this device",
    "Можно подписать устройство — чтобы не перепутать": "You can label device to avoid confusion",
    "Телефон": "Phone",
    "Лишнюю сессию можно удалить крестиком": "Extra session can be removed with cross icon",
    "Ссылка скопирована": "Link copied",
    "Скидка 20%!": "20% discount!",
    "Введите код": "Enter code",
  };

  function isEn() {
    return localStorage.getItem("silent_site_lang") === "en";
  }

  function tr(text) {
    if (!isEn()) return text;
    return ANIM_EN[text] || text;
  }

  function readyCountdownText(sec) {
    return isEn()
      ? `Channel ready. ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")} left - sign in or register`
      : `Канал готов. Осталось ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")} — войдите или зарегистрируйтесь`;
  }

  function setHash(view) {
    const next = HASH_VIEWS.includes(view) ? `#${view}` : "#";
    if (location.hash !== next && !(view === "home" && (!location.hash || location.hash === "#"))) {
      history.replaceState(null, "", next === "#" ? location.pathname + location.search : next);
    }
  }

  const routerButtons = openwrtView.querySelectorAll("[data-router]");
  const routerSections = openwrtView.querySelectorAll("[data-router-only]");

  function selectRouter(platform) {
    routerButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.router === platform));
    });
    routerSections.forEach((section) => {
      section.hidden = section.dataset.routerOnly !== platform;
    });
  }

  routerButtons.forEach((button) => {
    button.addEventListener("click", () => selectRouter(button.dataset.router));
  });

  async function showView(name, { push = true } = {}) {
    if (switching) return;
    const viewName = viewMap[name] ? name : "home";
    const target = viewMap[viewName];
    const visible = Object.values(viewMap).filter((view) => !view.hidden && view !== target);
    if (!target.hidden && visible.length === 0) {
      if (push) setHash(name);
      return;
    }
    switching = true;
    visible.forEach((view) => view.classList.add("is-leaving"));
    await new Promise((r) => setTimeout(r, prefersReduced ? 0 : 280));
    visible.forEach((view) => {
      view.hidden = true;
      view.classList.remove("is-leaving");
    });
    if (target === openwrtView) selectRouter("openwrt");
    target.hidden = false;
    target.classList.add("is-entering");
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    if (push) setHash(viewName);
    if (viewName === "guide" || viewName === "payment" || viewName === "bonuses") startVisibleDemos();
    await new Promise((r) => setTimeout(r, prefersReduced ? 0 : 420));
    target.classList.remove("is-entering");
    switching = false;
  }

  ["ios", "testflight"].forEach((name) => {
    document.querySelectorAll(`[data-open-${name}]`).forEach((el) => {
      el.addEventListener("click", (e) => { e.preventDefault(); showView(name); });
    });
  });

  function routeFromHash() {
    const h = (location.hash || "").replace(/^#/, "");
    showView(HASH_VIEWS.includes(h) ? h : "home", { push: false });
  }

  document.querySelectorAll("[data-open-guide]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showView("guide");
    });
  });
  document.querySelectorAll("[data-open-home]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showView("home");
    });
  });
  document.querySelectorAll("[data-open-payment]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showView("payment");
    });
  });
  document.querySelectorAll("[data-open-bonuses-page]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showView("bonuses");
    });
  });
  document.querySelectorAll("[data-open-terms]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showView("terms");
    });
  });
  document.querySelectorAll("[data-open-privacy]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showView("privacy");
    });
  });
  document.querySelectorAll("[data-open-mac]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showView("mac");
    });
  });
  document.querySelectorAll("[data-open-openwrt]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showView("openwrt");
    });
  });
  document.querySelectorAll("[data-open-pdn]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showView("pdn");
    });
  });
  window.addEventListener("hashchange", routeFromHash);

  function reorderGuideSections() {
    const order = ["g-register", "g-login", "g-excl", "g-server", "g-connect", "g-sessions"];
    const anchor = guideView.querySelector(".guide-footer-cta");
    if (!anchor) return;
    order.forEach((id) => {
      const section = document.getElementById(id);
      if (section) guideView.insertBefore(section, anchor);
    });
  }
  reorderGuideSections();

  const toc = document.querySelectorAll(".toc-chip");
  const sections = [...document.querySelectorAll(".guide-section[id]")];
  toc.forEach((chip) => {
    chip.addEventListener("click", () => {
      document.getElementById(chip.getAttribute("data-jump"))?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    });
  });
  if ("IntersectionObserver" in window && sections.length) {
    const tocObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          toc.forEach((c) => c.classList.toggle("is-active", c.getAttribute("data-jump") === entry.target.id));
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.1 }
    );
    sections.forEach((s) => tocObs.observe(s));
  }

  function sleep(ms) {
    // Паузы ролика одинаковые на ПК и телефоне. Windows часто включает
    // prefers-reduced-motion, и тогда каждый шаг схлопывался до 40 мс.
    return new Promise((r) => setTimeout(r, ms));
  }

  function moveCursor(cursor, x, y) {
    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;
  }

  function centerOf(el, stage) {
    const a = el.getBoundingClientRect();
    const b = stage.getBoundingClientRect();
    return {
      x: a.left - b.left + a.width * 0.65,
      y: a.top - b.top + a.height * 0.55,
    };
  }

  async function typeInto(field, text, delay = 50) {
    field.classList.add("is-focus");
    field.textContent = "";
    const caret = document.createElement("span");
    caret.className = "caret";
    field.appendChild(caret);
    for (const ch of text) {
      caret.insertAdjacentText("beforebegin", ch);
      await sleep(delay);
    }
    await sleep(180);
    field.classList.remove("is-focus");
    caret.remove();
  }

  async function clickEl(cursor, el, stage) {
    const p = centerOf(el, stage);
    moveCursor(cursor, p.x, p.y);
    cursor.classList.add("is-on");
    await sleep(260);
    cursor.classList.add("is-click");
    el.classList.add("is-press");
    await sleep(200);
    el.classList.remove("is-press");
    cursor.classList.remove("is-click");
  }

  function setCaption(node, text) {
    if (!node) return;
    const label = node.querySelector("[data-caption-text]");
    if (label) label.textContent = tr(text);
    node.classList.add("is-on");
  }

  function setDrawerOpen(stage, open) {
    const home = stage.querySelector("[data-home]");
    const dim = stage.querySelector("[data-dim]");
    const menu = stage.querySelector("[data-menu]");
    if (home) home.hidden = false;
    if (dim) dim.hidden = !open;
    if (menu) menu.hidden = !open;
  }

  function hideDrawerForPage(stage) {
    const home = stage.querySelector("[data-home]");
    const dim = stage.querySelector("[data-dim]");
    const menu = stage.querySelector("[data-menu]");
    if (home) home.hidden = true;
    if (dim) dim.hidden = true;
    if (menu) menu.hidden = true;
  }

  function setBoot(el, mode, text) {
    el.textContent = tr(text);
    el.classList.toggle("is-ready", mode === "ready");
    el.classList.toggle("is-wait", mode === "wait");
  }

  function resetAuthFields(stage, { tab = "login", promoVisible = false } = {}) {
    const tabLogin = stage.querySelector('[data-tab="login"]');
    const tabReg = stage.querySelector('[data-tab="register"]');
    const promo = stage.querySelector("[data-field=promo]");
    const email = stage.querySelector("[data-field=email]");
    const pass = stage.querySelector("[data-field=pass]");
    const btn = stage.querySelector("[data-btn=submit]");
    const row = stage.querySelector("[data-auth-row]");
    const done = stage.querySelector("[data-reg-done]");
    const form = stage.querySelector("[data-auth-form]");

    if (form) form.hidden = false;
    if (done) done.hidden = true;

    tabLogin?.classList.toggle("is-active", tab === "login");
    tabReg?.classList.toggle("is-active", tab === "register");
    if (promo) promo.hidden = !promoVisible;
    if (row) {
      const forgot = row.querySelector("[data-forgot]");
      if (forgot) forgot.hidden = tab !== "login";
    }
    if (email) {
      email.textContent = "you@example.com";
      email.style.color = "#9CA3AF";
    }
    if (pass) {
      pass.textContent = "••••••••";
      pass.style.color = "#9CA3AF";
    }
    if (promo) {
      promo.textContent = tr("Необязательно");
      promo.style.color = "#9CA3AF";
    }
    if (btn) {
      btn.classList.add("is-wait");
      btn.textContent = tr("Ожидание канала…");
    }
  }

  /** Shared: wait gray → green countdown → unlock black button */
  async function playBootstrapReady(stage, stopSignal, caption) {
    const boot = stage.querySelector("[data-boot]");
    const btn = stage.querySelector("[data-btn=submit]");
    setBoot(boot, "wait", "Подключение… подождите");
    btn.classList.add("is-wait");
    btn.textContent = tr("Ожидание канала…");
    setCaption(caption, "Каналу нужно пару секунд, чтобы подготовиться");
    await sleep(1600);
    if (stopSignal.stopped) return false;

    let sec = 119;
    setBoot(
      boot,
      "ready",
      readyCountdownText(sec)
    );
    setCaption(caption, "Готово — теперь можно войти или зарегистрироваться");
    btn.classList.remove("is-wait");
    // tick a few seconds for the animation
    for (let i = 0; i < 3; i++) {
      if (stopSignal.stopped) return false;
      await sleep(700);
      sec -= 1;
      setBoot(
        boot,
        "ready",
        readyCountdownText(sec)
      );
    }
    return true;
  }

  async function runRegister(stage, stopSignal) {
    const cursor = stage.querySelector(".demo-cursor");
    const caption = stage.querySelector(".demo-caption");
    const tabReg = stage.querySelector('[data-tab="register"]');
    const email = stage.querySelector("[data-field=email]");
    const pass = stage.querySelector("[data-field=pass]");
    const promo = stage.querySelector("[data-field=promo]");
    const btn = stage.querySelector("[data-btn=submit]");
    const form = stage.querySelector("[data-auth-form]");
    const done = stage.querySelector("[data-reg-done]");

    while (!stopSignal.stopped) {
      resetAuthFields(stage, { tab: "login", promoVisible: false });
      cursor.classList.add("is-on");
      moveCursor(cursor, 40, 50);

      const ok = await playBootstrapReady(stage, stopSignal, caption);
      if (!ok || stopSignal.stopped) break;

      btn.textContent = tr("Войти");
      await clickEl(cursor, tabReg, stage);
      tabReg.classList.add("is-active");
      stage.querySelector('[data-tab="login"]')?.classList.remove("is-active");
      if (promo) promo.hidden = false;
      const forgot = stage.querySelector("[data-forgot]");
      if (forgot) forgot.hidden = true;
      btn.textContent = tr("Зарегистрироваться");
      setCaption(caption, "Переключаемся на регистрацию");
      await sleep(650);
      if (stopSignal.stopped) break;

      moveCursor(cursor, ...Object.values(centerOf(email, stage)));
      setCaption(caption, "Введите email");
      email.style.color = "#000";
      await typeInto(email, "you@mail.ru", 42);
      if (stopSignal.stopped) break;

      moveCursor(cursor, ...Object.values(centerOf(pass, stage)));
      setCaption(caption, "Придумайте пароль");
      pass.style.color = "#000";
      await typeInto(pass, "••••••••", 60);
      if (stopSignal.stopped) break;

      moveCursor(cursor, ...Object.values(centerOf(promo, stage)));
      setCaption(caption, "Промокод или реферальный код — необязательно");
      promo.style.color = "#000";
      await typeInto(promo, "SILENT30", 45);
      if (stopSignal.stopped) break;

      await clickEl(cursor, btn, stage);
      setCaption(caption, "Откройте письмо и подтвердите email");
      if (form) form.hidden = true;
      if (done) done.hidden = false;
      await sleep(2400);
      if (stopSignal.stopped) break;
    }
  }

  async function runLogin(stage, stopSignal) {
    const cursor = stage.querySelector(".demo-cursor");
    const caption = stage.querySelector(".demo-caption");
    const email = stage.querySelector("[data-field=email]");
    const pass = stage.querySelector("[data-field=pass]");
    const btn = stage.querySelector("[data-btn=submit]");
    const boot = stage.querySelector("[data-boot]");

    while (!stopSignal.stopped) {
      resetAuthFields(stage, { tab: "login", promoVisible: false });
      cursor.classList.add("is-on");

      // Login: channel already ready (same screen as register, without promo)
      setBoot(
        boot,
        "ready",
        readyCountdownText(102)
      );
      btn.classList.remove("is-wait");
      btn.textContent = tr("Войти");
      setCaption(caption, "Тот же экран — переключаемся на «Войти»");
      await sleep(1100);
      if (stopSignal.stopped) break;

      moveCursor(cursor, ...Object.values(centerOf(email, stage)));
      setCaption(caption, "Введите email аккаунта");
      email.style.color = "#000";
      await typeInto(email, "you@mail.ru", 40);
      if (stopSignal.stopped) break;

      moveCursor(cursor, ...Object.values(centerOf(pass, stage)));
      setCaption(caption, "И пароль");
      pass.style.color = "#000";
      await typeInto(pass, "••••••••", 60);
      if (stopSignal.stopped) break;

      await clickEl(cursor, btn, stage);
      setCaption(caption, "Готово — открывается главный экран");
      btn.textContent = tr("Вход…");
      await sleep(2200);
      if (stopSignal.stopped) break;
    }
  }

  async function runOverview(stage, stopSignal) {
    const cursor = stage.querySelector(".demo-cursor");
    const caption = stage.querySelector(".demo-caption");
    const toggle = stage.querySelector("[data-toggle]");
    const status = stage.querySelector("[data-status]");
    if (!toggle || !status) return;

    while (!stopSignal.stopped) {
      toggle.classList.remove("is-on", "is-connecting");
      status.classList.remove("is-on");
      status.textContent = tr("Отключено");
      setCaption(caption, "Так выглядит главный экран после входа");
      cursor.classList.add("is-on");
      const p = centerOf(toggle, stage);
      moveCursor(cursor, p.x - 36, p.y + 18);
      await sleep(800);
      if (stopSignal.stopped) break;

      setCaption(caption, "Нажатие тумблера включает VPN");
      moveCursor(cursor, p.x, p.y);
      await sleep(350);
      cursor.classList.add("is-click");
      toggle.classList.add("is-connecting");
      status.textContent = tr("Подключение…");
      await sleep(220);
      cursor.classList.remove("is-click");
      await sleep(1300);
      toggle.classList.remove("is-connecting");
      toggle.classList.add("is-on");
      status.classList.add("is-on");
      status.textContent = tr("Подключено");
      setCaption(caption, "Подключено — трафик идёт через VPN");
      await sleep(1800);
      if (stopSignal.stopped) break;

      setCaption(caption, "Повторное нажатие отключает VPN");
      await clickEl(cursor, toggle, stage);
      toggle.classList.remove("is-on");
      status.classList.remove("is-on");
      status.textContent = tr("Отключено");
      await sleep(1200);
    }
  }

  async function runConnect(stage, stopSignal) {
    const cursor = stage.querySelector(".demo-cursor");
    const caption = stage.querySelector(".demo-caption");
    const toggle = stage.querySelector("[data-toggle]");
    const status = stage.querySelector("[data-status]");
    const main = stage.querySelector("[data-connect-main]");
    const menu = stage.querySelector("[data-connect-menu]");
    const dns = stage.querySelector("[data-connect-dns]");
    const server = stage.querySelector("[data-connect-server]");
    const dim = stage.querySelector("[data-connect-dim]");
    const openMenu = stage.querySelector("[data-open-menu]");
    const openDns = stage.querySelector("[data-open-dns]");
    const openServer = stage.querySelector("[data-open-server]");
    const dnsServer = stage.querySelector("[data-dns-server]");
    const dnsCustom = stage.querySelector("[data-dns-custom]");
    const dnsUse = stage.querySelector("[data-dns-use]");
    const dnsDialog = stage.querySelector("[data-dns-dialog]");
    const dnsApply = stage.querySelector("[data-dns-apply]");
    const dnsServerMark = dnsServer?.querySelector(".demo-radio-mark");
    const dnsCustomMark = dnsCustom?.querySelector(".demo-radio-mark");
    const menuDnsLabel = stage.querySelector("[data-connect-dns-label]");
    const menuServerLabel = stage.querySelector("[data-connect-server-label]");
    const server1 = stage.querySelector("[data-server1]");
    const server2 = stage.querySelector("[data-server2]");
    const server3 = stage.querySelector("[data-server3]");

    if (!toggle || !status || !openMenu || !openDns || !openServer || !dnsServer || !dnsCustom || !dnsUse || !dnsDialog || !dnsApply || !server1 || !server2 || !server3) {
      return;
    }

    const setDnsRadio = (custom) => {
      dnsServerMark?.classList.toggle("is-on", !custom);
      dnsCustomMark?.classList.toggle("is-on", custom);
    };

    while (!stopSignal.stopped) {
      if (main) main.hidden = false;
      if (menu) menu.hidden = true;
      if (dim) dim.hidden = true;
      if (dns) dns.hidden = true;
      if (server) server.hidden = true;
      setDnsRadio(false);
      if (dnsDialog) dnsDialog.hidden = true;
      if (menuDnsLabel) menuDnsLabel.textContent = tr("Как на сервере");
      if (menuServerLabel) menuServerLabel.textContent = tr("сервер 1");
      server1.textContent = tr("● Сервер 1");
      server2.textContent = tr("○ Сервер 2");
      server3.textContent = tr("○ Сервер 3");
      toggle.classList.remove("is-on", "is-connecting");
      status.classList.remove("is-on");
      status.textContent = tr("Отключено");
      setCaption(caption, "Главный экран: тумблер и меню слева");
      cursor.classList.add("is-on");
      const p = centerOf(toggle, stage);
      moveCursor(cursor, p.x - 36, p.y + 18);
      await sleep(1800);
      if (stopSignal.stopped) break;

      setCaption(caption, "Меню слева: DNS и выбор сервера");
      await clickEl(cursor, openMenu, stage);
      if (menu) menu.hidden = false;
      if (dim) dim.hidden = false;
      await sleep(1800);
      if (stopSignal.stopped) break;

      setCaption(caption, "Меню → DNS: «Как на сервере» или «Свой DNS»");
      await clickEl(cursor, openDns, stage);
      if (menu) menu.hidden = true;
      if (dim) dim.hidden = true;
      if (main) main.hidden = true;
      if (dns) dns.hidden = false;
      await sleep(2200);
      if (stopSignal.stopped) break;

      await clickEl(cursor, dnsCustom, stage);
      setDnsRadio(true);
      setCaption(caption, "Свой DNS: до 3 адресов через запятую");
      await sleep(2200);
      if (stopSignal.stopped) break;

      setCaption(caption, "Подтверждение: «Использовать свой DNS»");
      await clickEl(cursor, dnsUse, stage);
      dnsDialog.hidden = false;
      await sleep(2000);
      if (stopSignal.stopped) break;

      setCaption(caption, "Применить? Смена DNS после переподключения");
      await clickEl(cursor, dnsApply, stage);
      dnsDialog.hidden = true;
      await sleep(1600);
      if (stopSignal.stopped) break;

      if (dns) dns.hidden = true;
      if (main) main.hidden = false;
      if (menu) menu.hidden = false;
      if (dim) dim.hidden = false;
      if (menuDnsLabel) menuDnsLabel.textContent = tr("Свой DNS");
      setCaption(caption, "Меню → Выбор сервера: Сервер 1 / 2 / 3");
      await clickEl(cursor, openServer, stage);
      if (menu) menu.hidden = true;
      if (dim) dim.hidden = true;
      if (main) main.hidden = true;
      if (server) server.hidden = false;
      await sleep(2200);
      if (stopSignal.stopped) break;

      await clickEl(cursor, server2, stage);
      server1.textContent = tr("○ Сервер 1");
      server2.textContent = tr("● Сервер 2");
      server3.textContent = tr("○ Сервер 3");
      setCaption(caption, "Сервер 2 выбран; примените и переподключите VPN");
      await sleep(2600);
      if (stopSignal.stopped) break;

      if (server) server.hidden = true;
      if (main) main.hidden = false;
      if (menu) menu.hidden = false;
      if (dim) dim.hidden = false;
      if (menuServerLabel) menuServerLabel.textContent = tr("сервер 2");
      await sleep(1800);
      if (stopSignal.stopped) break;

      if (menu) menu.hidden = true;
      if (dim) dim.hidden = true;
      if (main) main.hidden = false;
      const p2 = centerOf(toggle, stage);
      setCaption(caption, "Главный экран: включаем VPN");
      moveCursor(cursor, p2.x - 36, p2.y + 18);
      await sleep(1400);
      if (stopSignal.stopped) break;
      moveCursor(cursor, p2.x, p2.y);
      await sleep(900);
      cursor.classList.add("is-click");
      toggle.classList.add("is-connecting");
      status.textContent = tr("Подключение…");
      await sleep(220);
      cursor.classList.remove("is-click");
      await sleep(1200);
      toggle.classList.remove("is-connecting");
      toggle.classList.add("is-on");
      status.classList.add("is-on");
      status.textContent = tr("Подключено");
      setCaption(caption, "VPN подключён с новыми параметрами");
      await sleep(2200);
      if (stopSignal.stopped) break;

      setCaption(caption, "Выключаем тем же тумблером");
      await clickEl(cursor, toggle, stage);
      toggle.classList.remove("is-on");
      status.classList.remove("is-on");
      status.textContent = tr("Отключено");
      await sleep(1800);
    }
  }

  async function runExclusions(stage, stopSignal) {
    const cursor = stage.querySelector(".demo-cursor");
    const caption = stage.querySelector(".demo-caption");
    const menu = stage.querySelector("[data-menu]");
    const list = stage.querySelector("[data-excl]");
    const tabApps = stage.querySelector("[data-excl-tab-apps]");
    const tabSites = stage.querySelector("[data-excl-tab-sites]");
    const viewApps = stage.querySelector("[data-excl-apps]");
    const viewSites = stage.querySelector("[data-excl-sites]");
    const modeBlack = stage.querySelector("[data-excl-mode-black]");
    const modeWhite = stage.querySelector("[data-excl-mode-white]");
    const selectAll = stage.querySelector("[data-excl-select-all]");
    const openBtn = stage.querySelector("[data-open-excl]");
    const hint = stage.querySelector("[data-excl-hint]");
    const items = [...stage.querySelectorAll("[data-app]")];
    if (!openBtn || !tabApps || !tabSites || !viewApps || !viewSites || !modeBlack || !modeWhite || !selectAll) {
      return;
    }

    while (!stopSignal.stopped) {
      setDrawerOpen(stage, true);
      list.hidden = true;
      viewApps.hidden = false;
      viewSites.hidden = true;
      tabApps.classList.add("is-active");
      tabSites.classList.remove("is-active");
      modeBlack.classList.add("is-active");
      modeWhite.classList.remove("is-active");
      if (hint) hint.textContent = tr("ЧС: выбранные мимо VPN");
      selectAll.querySelector(".demo-check")?.classList.remove("is-on");
      items.forEach((it) => {
        it.querySelector(".demo-check")?.classList.remove("is-on");
        it.classList.remove("is-hot");
      });
      openBtn.classList.remove("is-hot");
      setCaption(caption, "Меню слева → «Исключения»");
      cursor.classList.add("is-on");
      moveCursor(cursor, 48, 70);
      await sleep(1100);
      if (stopSignal.stopped) break;

      openBtn.classList.add("is-hot");
      await clickEl(cursor, openBtn, stage);
      setCaption(caption, "Открываем исключения");
      await sleep(1400);
      hideDrawerForPage(stage);
      list.hidden = false;
      await sleep(1800);
      if (stopSignal.stopped) break;

      setCaption(caption, "Приложения: режим ЧС или БС");
      await clickEl(cursor, modeWhite, stage);
      modeBlack.classList.remove("is-active");
      modeWhite.classList.add("is-active");
      if (hint) hint.textContent = tr("БС: только выбранные через VPN");
      await sleep(2000);
      if (stopSignal.stopped) break;

      await clickEl(cursor, modeBlack, stage);
      modeBlack.classList.add("is-active");
      modeWhite.classList.remove("is-active");
      if (hint) hint.textContent = tr("ЧС: выбранные мимо VPN");
      await sleep(2000);
      if (stopSignal.stopped) break;

      setCaption(caption, "«Выделить все» отмечает сразу весь список приложений");
      await clickEl(cursor, selectAll, stage);
      selectAll.querySelector(".demo-check")?.classList.add("is-on");
      items.forEach((it) => it.querySelector(".demo-check")?.classList.add("is-on"));
      await sleep(900);
      if (stopSignal.stopped) break;

      setCaption(caption, "Снимаем галку — все приложения снова без отметки");
      await clickEl(cursor, selectAll, stage);
      selectAll.querySelector(".demo-check")?.classList.remove("is-on");
      items.forEach((it) => it.querySelector(".demo-check")?.classList.remove("is-on"));
      await sleep(800);
      if (stopSignal.stopped) break;

      setCaption(caption, "Дальше можно отметить приложения по одному");
      for (const app of items) {
        if (stopSignal.stopped) break;
        app.classList.add("is-hot");
        await clickEl(cursor, app, stage);
        app.querySelector(".demo-check")?.classList.add("is-on");
        await sleep(1200);
        app.classList.remove("is-hot");
      }
      if (stopSignal.stopped) break;
      setCaption(caption, "Переключаемся на вкладку «Сайты»");
      await clickEl(cursor, tabSites, stage);
      tabApps.classList.remove("is-active");
      tabSites.classList.add("is-active");
      viewApps.hidden = true;
      viewSites.hidden = false;
      await sleep(1800);
      if (stopSignal.stopped) break;

      setCaption(caption, "Здесь добавляются домены и IP, которые идут мимо VPN");
      await sleep(2400);
    }
  }

  function setSubscriptionDemoTier(stage, tier) {
    stage.querySelectorAll("[data-tier]").forEach((item) => {
      item.classList.toggle("is-active", item.getAttribute("data-tier") === String(tier));
    });
    stage.querySelectorAll("[data-price]").forEach((item) => {
      item.textContent = item.getAttribute(`data-price-${tier}`);
    });
  }

  async function runSubscription(stage, stopSignal) {
    const cursor = stage.querySelector(".demo-cursor");
    const caption = stage.querySelector(".demo-caption");
    const active = stage.querySelector("[data-sub-active]");
    const plans = stage.querySelector("[data-sub-plans]");
    const confirm = stage.querySelector("[data-sub-confirm]");
    const wait = stage.querySelector("[data-sub-wait]");
    const ok = stage.querySelector("[data-sub-ok]");
    const openBtn = stage.querySelector("[data-open-sub]");
    const earlyBtn = stage.querySelector("[data-pay-early]");
    const fiveBtn = stage.querySelector('[data-tier="5"]');
    const planBtn = stage.querySelector('[data-plan="monthly"]');
    const confirmBtn = stage.querySelector("[data-confirm-payment]");

    while (!stopSignal.stopped) {
      setDrawerOpen(stage, true);
      active.hidden = true;
      plans.hidden = true;
      confirm.hidden = true;
      wait.hidden = true;
      ok.hidden = true;
      openBtn.classList.remove("is-hot");
      planBtn?.classList.remove("is-press");
      setSubscriptionDemoTier(stage, 3);
      setCaption(caption, "Меню слева → «Подписка»");
      cursor.classList.add("is-on");
      moveCursor(cursor, 48, 70);
      await sleep(1000);
      if (stopSignal.stopped) break;

      openBtn.classList.add("is-hot");
      await clickEl(cursor, openBtn, stage);
      setCaption(caption, "Открываем раздел подписки");
      await sleep(1400);
      hideDrawerForPage(stage);
      active.hidden = false;
      setCaption(caption, "Подписка активна — можно оплатить заранее");
      await sleep(1500);
      if (stopSignal.stopped) break;

      setCaption(caption, "Нажимаем «Оплатить заранее»");
      await clickEl(cursor, earlyBtn, stage);
      active.hidden = true;
      plans.hidden = false;
      await sleep(700);
      if (stopSignal.stopped) break;

      setCaption(caption, "Выбираем 5 устройств");
      await clickEl(cursor, fiveBtn, stage);
      setSubscriptionDemoTier(stage, 5);
      await sleep(1000);
      if (stopSignal.stopped) break;

      setCaption(caption, "Выбираем тариф");
      await clickEl(cursor, planBtn, stage);
      await sleep(400);
      plans.hidden = true;
      confirm.hidden = false;
      setCaption(caption, "Проверяем перенос остатка и сумму");
      await sleep(2400);
      if (stopSignal.stopped) break;

      setCaption(caption, "Подтверждаем переход в платёжную систему");
      await clickEl(cursor, confirmBtn, stage);
      confirm.hidden = true;
      wait.hidden = false;
      setCaption(caption, "Ждём подтверждения оплаты");
      await sleep(2200);
      if (stopSignal.stopped) break;

      wait.hidden = true;
      ok.hidden = false;
      setCaption(caption, "Оплата прошла успешно");
      await sleep(2400);
    }
  }

  async function runReferral(stage, stopSignal) {
    const cursor = stage.querySelector(".demo-cursor");
    const caption = stage.querySelector(".demo-caption");
    const menu = stage.querySelector("[data-menu]");
    const page = stage.querySelector("[data-bonuses]");
    const openBtn = stage.querySelector("[data-open-bonuses]");
    const copyBtn = stage.querySelector("[data-copy-ref]");
    const copyMsg = stage.querySelector("[data-copy-msg]");
    const promoField = stage.querySelector("[data-field=promo-check]");
    const checkBtn = stage.querySelector("[data-check-promo]");
    const promoMsg = stage.querySelector("[data-promo-msg]");

    while (!stopSignal.stopped) {
      setDrawerOpen(stage, true);
      page.hidden = true;
      openBtn.classList.remove("is-hot");
      if (copyMsg) copyMsg.hidden = true;
      if (promoMsg) promoMsg.hidden = true;
      if (promoField) {
        promoField.textContent = tr("Введите код");
        promoField.style.color = "#9CA3AF";
      }
      setCaption(caption, "Меню слева → «Бонусы» — реферальная ссылка");
      cursor.classList.add("is-on");
      moveCursor(cursor, 48, 70);
      await sleep(1000);
      if (stopSignal.stopped) break;

      openBtn.classList.add("is-hot");
      await clickEl(cursor, openBtn, stage);
      setCaption(caption, "Открываем бонусную программу");
      await sleep(350);
      hideDrawerForPage(stage);
      page.hidden = false;
      await sleep(700);
      if (stopSignal.stopped) break;

      setCaption(caption, "Копируем ссылку и отправляем другу");
      await clickEl(cursor, copyBtn, stage);
      if (copyMsg) copyMsg.hidden = false;
      await sleep(1200);
      if (stopSignal.stopped) break;

      await sleep(2400);
    }
  }

  async function runPromo(stage, stopSignal) {
    const cursor = stage.querySelector(".demo-cursor");
    const caption = stage.querySelector(".demo-caption");
    const menu = stage.querySelector("[data-menu]");
    const page = stage.querySelector("[data-bonuses]");
    const openBtn = stage.querySelector("[data-open-bonuses]");
    const copyBtn = stage.querySelector("[data-copy-ref]");
    const copyMsg = stage.querySelector("[data-copy-msg]");
    const promoField = stage.querySelector("[data-field=promo-check]");
    const checkBtn = stage.querySelector("[data-check-promo]");
    const promoMsg = stage.querySelector("[data-promo-msg]");

    while (!stopSignal.stopped) {
      setDrawerOpen(stage, true);
      page.hidden = true;
      openBtn.classList.remove("is-hot");
      if (copyMsg) copyMsg.hidden = true;
      if (promoMsg) promoMsg.hidden = true;
      if (promoField) {
        promoField.textContent = tr("Введите код");
        promoField.style.color = "#9CA3AF";
      }
      setCaption(caption, "Меню слева → «Бонусы» — промокод");
      cursor.classList.add("is-on");
      moveCursor(cursor, 48, 70);
      await sleep(1000);
      if (stopSignal.stopped) break;

      openBtn.classList.add("is-hot");
      await clickEl(cursor, openBtn, stage);
      setCaption(caption, "Открываем бонусную программу");
      await sleep(350);
      hideDrawerForPage(stage);
      page.hidden = false;
      await sleep(700);
      if (stopSignal.stopped) break;

      moveCursor(cursor, ...Object.values(centerOf(promoField, stage)));
      setCaption(caption, "Проверяем промокод");
      promoField.style.color = "#000";
      await typeInto(promoField, "SILENT20", 45);
      if (stopSignal.stopped) break;

      await clickEl(cursor, checkBtn, stage);
      if (promoMsg) promoMsg.hidden = false;
      setCaption(caption, "Скидка применена к тарифу");
      await sleep(2400);
    }
  }

  async function runSessions(stage, stopSignal) {
    const cursor = stage.querySelector(".demo-cursor");
    const caption = stage.querySelector(".demo-caption");
    const menu = stage.querySelector("[data-menu]");
    const page = stage.querySelector("[data-sessions]");
    const openBtn = stage.querySelector("[data-open-sessions]");
    const android = stage.querySelector('[data-session="android"]');
    const renameBtn = android?.querySelector("[data-rename]");
    const customLabel = android?.querySelector("[data-custom-label]");
    const sub = stage.querySelector("[data-sessions-sub]");

    while (!stopSignal.stopped) {
      setDrawerOpen(stage, true);
      page.hidden = true;
      openBtn.classList.remove("is-hot");
      android?.classList.remove("is-hot");
      if (customLabel) {
        customLabel.hidden = true;
        customLabel.textContent = "";
      }
      if (sub) sub.textContent = tr("VPN онлайн: 1 из 2");
      setCaption(caption, "Сессия — вход с устройства. До 3 одновременно");
      cursor.classList.add("is-on");
      moveCursor(cursor, 48, 70);
      await sleep(1100);
      if (stopSignal.stopped) break;

      openBtn.classList.add("is-hot");
      await clickEl(cursor, openBtn, stage);
      setCaption(caption, "Меню слева → «Сессии»");
      await sleep(350);
      hideDrawerForPage(stage);
      page.hidden = false;
      await sleep(800);
      if (stopSignal.stopped) break;

      setCaption(caption, "Зелёная точка — VPN онлайн на этом устройстве");
      await sleep(1600);
      if (stopSignal.stopped) break;

      android?.classList.add("is-hot");
      setCaption(caption, "Можно подписать устройство — чтобы не перепутать");
      await clickEl(cursor, renameBtn, stage);
      if (customLabel) {
        customLabel.hidden = false;
        customLabel.textContent = tr("Телефон");
      }
      await sleep(1400);
      if (stopSignal.stopped) break;

      setCaption(caption, "Лишнюю сессию можно удалить крестиком");
      await sleep(2200);
      android?.classList.remove("is-hot");
    }
  }

  const runners = {
    overview: runOverview,
    register: runRegister,
    login: runLogin,
    connect: runConnect,
    exclusions: runExclusions,
    subscription: runSubscription,
    referral: runReferral,
    promo: runPromo,
    sessions: runSessions,
  };

  function stopDemo(id) {
    const ctrl = demoControllers.get(id);
    if (ctrl) ctrl.stopped = true;
  }

  function startDemo(stage) {
    const id = stage.getAttribute("data-demo");
    if (!id || !runners[id]) return;
    stopDemo(id);
    const signal = { stopped: false };
    demoControllers.set(id, signal);
    runners[id](stage, signal);
  }

  function startVisibleDemos() {
    document.querySelectorAll(".demo-stage[data-demo]").forEach((stage) => {
      const rect = stage.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9 && rect.bottom > 80) startDemo(stage);
    });
  }

  if ("IntersectionObserver" in window) {
    const demoObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("data-demo");
          if (entry.isIntersecting && entry.intersectionRatio > 0.35) startDemo(entry.target);
          else stopDemo(id);
        });
      },
      { threshold: [0.35, 0.6] }
    );
    document.querySelectorAll(".demo-stage[data-demo]").forEach((s) => demoObs.observe(s));
  }

  function copyCommand(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, area.value.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    area.remove();
    return ok;
  }

  document.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const pre = btn.closest(".cmd-block")?.querySelector("pre");
      if (!pre) return;
      const text = pre.textContent.replace(/\n$/, "");
      let ok = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch (_) {
          ok = false;
        }
      }
      if (!ok) ok = copyCommand(text);
      if (!ok) return;
      const prev = btn.textContent;
      btn.textContent = isEn() ? "Copied" : "Скопировано";
      setTimeout(() => {
        btn.textContent = prev;
      }, 1600);
    });
  });

  const initialHash = (location.hash || "").replace(/^#/, "");
  if (HASH_VIEWS.includes(initialHash)) {
    homeView.hidden = true;
    HASH_VIEWS.forEach((name) => {
      viewMap[name].hidden = name !== initialHash;
    });
    startVisibleDemos();
  } else {
    HASH_VIEWS.forEach((name) => {
      viewMap[name].hidden = true;
    });
    homeView.hidden = false;
  }
})();

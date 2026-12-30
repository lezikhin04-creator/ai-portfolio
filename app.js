const $ = (s) => document.querySelector(s),
  id = (s) => document.getElementById(s);
let en = false;
try {
  en = localStorage.getItem("vl-language") === "en";
} catch {}
const tr = (a, b) => (en ? b : a),
  base = "https://lezikhin04-creator.github.io/",
  git = "https://github.com/lezikhin04-creator",
  tg = "https://t.me/icaruskxx",
  linked = "https://www.linkedin.com/in/vladislav-lezikhin/";
const paths = {
  ext: "M5 19 19 5M6 5h13v13",
  down: "M12 4v16m-7-7 7 7 7-7",
  play: "M6 4v16l14-8z",
  pause: "M8 5v14M16 5v14",
  full: "M4 10V4h6M14 4h6v6M4 14v6h6M14 20h6v-6",
  x: "M5 5l14 14M5 19 19 5",
  plus: "M4 12h16M12 4v16",
  next: "M4 12h16m-7-7 7 7-7 7",
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>';
const link = (name, url, c = "") =>
  '<a class="' +
  c +
  '" href="' +
  url +
  '" target="_blank" rel="noopener noreferrer">' +
  name +
  icon("ext") +
  "</a>";
const media = (file, alt) =>
  '<button class="shot" data-zoom="' +
  file +
  '"><img loading="lazy" src="./m/' +
  file +
  '.png" alt="' +
  alt +
  '"><i>' +
  icon("plus") +
  "</i></button>";
const reel = id("reel"),
  detail = id("detail"),
  zoom = id("zoom"),
  player = id("player");
let data = [],
  wanted = !matchMedia("(prefers-reduced-motion: reduce)").matches,
  visible = false;
function projects() {
  const demo = tr("Открыть демо", "Live demo"),
    code = (repo) =>
      link(demo, base + repo + "/", "btn") + link("GitHub", git + "/" + repo);
  return [
    [
      "novamarket",
      "NovaMarket",
      "RAG · Python · SQLite",
      tr(
        "Оператор видит сумму возврата и пункт правил, на который можно сослаться в ответе клиенту.",
        "Support agents see the refund amount and the policy clause they can cite in their reply.",
      ),
      "refund",
      tr(
        "Покупатель оплатил наушники деньгами и баллами. Оператору нужно выяснить, кто согласует возврат и сколько вернуть каждым способом.",
        "A customer paid for headphones with cash and points. Support needs to determine who approves the refund and how to split it.",
      ),
      tr(
        "Я связал поиск по регламентам с данными заказа в SQLite. В гибридном режиме BM25 и bge-m3 ищут правила по словам и смыслу. Оператор видит разбивку и может сверить цитату с источником. На записи показан локальный режим поиска по словам без генерации.",
        "I connected policy retrieval to order data in SQLite. In hybrid mode, BM25 and bge-m3 retrieve rules by keyword and meaning. The agent checks the split and the original passage. The reel shows local keyword search without generation.",
      ),
      tr(
        "На открытых примерах из отчёта базовая версия прошла 29 из 36 проверок, MVP — 36 из 36. Эти же примеры использовались для отладки. Поиск по словам тоже прошёл все 36 проверок. Независимая оценка полных ответов ещё не завершена.",
        "The baseline passed 29 of 36 public checks and the MVP passed all 36. These synthetic examples also guided development. Keyword search alone passed all 36 as well. Independent evaluation of full answers is still pending.",
      ),
      ["ask", "result", "citation", "positions", "guide"],
      "",
    ],
    [
      "builder",
      "In App Builder",
      "iOS · Swift · MCP",
      tr(
        "К языковой модели (LLM) можно подключить рабочие инструменты из каталога с 183 интеграциями.",
        "App creators can give a language model access to tools from a catalog of 183 integrations.",
      ),
      "",
      tr(
        "Пользователю конструктора нужно подключать внешние сервисы к своему рабочему пространству и управлять доступом.",
        "App creators need to connect external services to a workspace and manage access.",
      ),
      tr(
        "Я отвечал за подключение 183 интеграций. В зависимости от сервиса пользователь проходит OAuth или вводит ключ API. Клиент показывает статус подключения и позволяет отключить сервис. Серверная часть включает инструменты API и MCP.",
        "I was responsible for connecting 183 integrations. Depending on the provider, the user completes OAuth or enters an API key. The client displays connection status and supports disconnection. The server includes API and MCP tools.",
      ),
      tr(
        "В каталоге восемь категорий. Пользователь может, например, подключить GitHub к проекту, проверить статус подключения и отозвать доступ из того же раздела.",
        "The catalog spans eight categories. For example, users can connect GitHub to a project, check its status and revoke access from the same screen.",
      ),
      [],
      "",
    ],
    [
      "store",
      tr("От ларька до сети", "From Kiosk to Chain"),
      "OpenCode · JavaScript",
      tr(
        "Игра про торговлю, созданная с помощью ИИ. Можно менять цены и сразу видеть, как это влияет на спрос и выручку.",
        "An AI-assisted retail game where players can change prices and see how demand and revenue respond.",
      ),
      "game",
      tr(
        "Игрок начинает с 8 000 ₽ и пустых полок. Каждую закупку и продажу должно быть легко проверить по кассе и остаткам.",
        "The player starts with ₽8,000 and empty shelves. Every purchase and sale must reconcile with cash and inventory.",
      ),
      tr(
        "Я разбил работу на этапы, ставил задачи ИИ и проверял экономику игры. В истории разработки сохранил запросы, фрагменты ответов и критерии проверки.",
        "I split the work into stages, prompted the AI and tested the economy. The development log includes prompts, response excerpts and acceptance criteria.",
      ),
      tr(
        "Попробуйте заказать 500 бутылок воды. После уменьшения заказа до доступного объёма на полке будет 400 бутылок. Продайте две и сверьте результат — 398 бутылок и 70 ₽.",
        "Try ordering 500 bottles of water. Reduce the purchase to the affordable quantity of 400. Sell two and verify the result — 398 bottles and ₽70.",
      ),
      ["stall", "stocked", "automation", "third-store"],
      code("ot-larka-do-seti") +
        link(
          tr("История работы с ИИ", "AI development log"),
          git + "/ot-larka-do-seti/blob/main/docs/ai-history/INDEX.md",
        ),
    ],
    [
      "vector",
      "Vector One",
      "React · Three.js",
      tr(
        "Покупатель может разобрать компьютер в 3D и увидеть, где находится каждая деталь.",
        "Shoppers can take a PC apart in 3D and see where each component fits.",
      ),
      "vector",
      "",
      "",
      "",
      [],
      code("vector-one"),
    ],
    [
      "buyer",
      tr("Кабинет покупателя", "Buyer workspace"),
      "Frontend · UI",
      tr(
        "Покупатель видит статус заявки и может сверить предложения поставщиков с исходным списком товаров.",
        "Buyers can track a request and check supplier offers against the original item list.",
      ),
      "buyer",
      "",
      "",
      "",
      [],
      code("buyer-cabinet"),
    ],
    ...["Grant", "Hurghada", "Luxor", "Borovaya", "Lookscout"].map((v, i) => [
      v,
      ["Grant Jewellery", "Hurghada", "Luxor Store", "Borovaya", "Lookscout"][
        i
      ],
      "Frontend · Web",
      tr(
        [
          "Покупатель может сравнить украшения в избранном, рассмотреть детали и выбрать размер до заказа.",
          "Турист может собрать маршрут из сохранённых мест и выбрать экскурсию в одном городском гиде.",
          "В магазине одежды выбранный размер виден в корзине, поэтому заказ легко проверить перед оплатой.",
          "Покупатель выбирает воду по объёму и видит, хватает ли суммы заказа для доставки.",
          "Клиент может сравнить тарифы агентства и оценить похожие работы до первого разговора с командой.",
        ][i],
        [
          "Shoppers can save pieces to compare, inspect details and choose a size before ordering.",
          "Travelers can plan a day around saved places and choose a tour in the same city guide.",
          "The clothing store shows sizes in the cart so shoppers can check their choices before checkout.",
          "Customers can filter water by bottle size and see whether their order meets the delivery minimum.",
          "Clients can compare agency plans and review similar projects before the first call.",
        ][i],
      ),
      "",
      "",
      "",
      "",
      [],
      code(
        [
          "grant-jewellery",
          "hurghada",
          "luxor-store",
          "borovaya-storefront",
          "lookscout-agency",
        ][i],
      ),
      v,
    ]),
  ];
}
function graph() {
  return '<div class="graph" aria-hidden="true"><span>GitHub</span><span>Slack</span><strong>183</strong><span>Stripe</span><span>Notion</span></div>';
}
function card([key, name, stack, desc, pic, , , , , , video], i) {
  return (
    '<a class="card" href="#' +
    key +
    '"><div class="cover ' +
    key +
    '">' +
    (video
      ? '<img loading="lazy" src="./m/' +
        video +
        '.jpg" alt=""><i>' +
        icon("play") +
        "</i>"
      : pic
        ? '<img loading="lazy" src="./m/' + pic + '.png" alt="">'
        : key === "builder"
          ? graph()
          : illustration(key)) +
    '</div><div class="info"><small>' +
    stack +
    "</small><h3>" +
    name +
    icon("next") +
    "</h3><p>" +
    desc +
    "</p></div></a>"
  );
}
function render() {
  id("menu").ariaLabel = tr("Меню", "Menu");
  const expanded = $("details")?.open;

  document.documentElement.lang = en ? "en" : "ru";
  let name = tr("Владислав Лезихин", "Vladislav Lezikhin");
  document.title = name + " — AI Engineer";
  data = [...projects(), ...additionalProjects(), splintCase()];
  id("nav").innerHTML =
    '<a href="#projects">' +
    tr("Проекты", "Projects") +
    '</a><a href="#bridge">AI Bridge</a><a href="#about">' +
    tr("Опыт", "Experience") +
    '</a><a href="#contacts">' +
    tr("Контакты", "Contact") +
    "</a>";
  id("lang").innerHTML = en ? "<span>RU</span> / EN" : "RU / <span>EN</span>";
  id("lang").ariaLabel = tr("Switch to English", "Переключить на русский");
  id("write").innerHTML = tr("Написать", "Message") + icon("ext");
  id("intro").innerHTML =
    '<div class="kicker"><b></b>AI Engineer ' +
    tr("/ Разработчик", "/ Developer") +
    "</div><h1>" +
    name.replace(" ", "<br>") +
    "</h1><p>" +
    tr(
      "Создаю продукты с ИИ — от поиска по документам до мобильных приложений и веб-сервисов.",
      "I build AI products, from document search to mobile apps and web services.",
    ) +
    '</p><div class="actions"><a class="btn" href="#projects">' +
    tr("Смотреть проекты", "View projects") +
    icon("down") +
    "</a>" +
    link("GitHub", git) +
    "</div>";
  id("projects").innerHTML =
    '<div class="heading"><h2>' +
    tr("Избранные проекты", "Selected projects") +
    '</h2><span>07</span></div><div class="grid">' +
    [...data.slice(0, 3), ...data.slice(10, 13)].map(card).join("") +
    "</div>";
  splintFeature();
  bridge();
  id("library").innerHTML =
    '<div class="heading"><h2>' +
    tr("Ещё приложения", "More applications") +
    "</h2></div>" +
    data.slice(13, -1).map(compact).join("");
  id("other").innerHTML =
    '<div class="heading"><h2>' +
    tr("Веб-разработка", "Web development") +
    "</h2>" +
    '<a href="' +
    base +
    'portfolio/#top">' +
    tr("Все сайты", "All sites") +
    icon("next") +
    "</a>" +
    '</div><div class="grid extra">' +
    data.slice(3, 6).map(card).join("") +
    "</div><details><summary>" +
    '<span class="expand">' +
    tr("Показать ещё 4 проекта", "Show 4 more projects") +
    '</span><span class="collapse">' +
    tr("Свернуть проекты", "Show fewer projects") +
    "</span>" +
    icon("plus") +
    '</summary><div class="grid extra">' +
    data.slice(6, 10).map(card).join("") +
    "</div></details>";
  if (expanded) $("details").open = true;
  const rows = [
    [
      "Frontend",
      "Middle Frontend Developer",
      tr(
        "Собираю адаптивные интерфейсы на React и TypeScript. Разбиваю экраны на компоненты, подключаю REST API и продумываю состояния загрузки, ошибок и пустых списков.",
        "I build responsive interfaces with React and TypeScript. I split screens into components, connect REST APIs and handle loading, errors and empty states.",
      ),
    ],
    [
      "iOS",
      tr("Мобильная разработка", "Mobile development"),
      tr(
        "Создаю и дорабатываю приложения на Swift с помощью ИИ. В ChatGPT App работал с потоковыми ответами моделей, в Plant Identifier — со сценарием распознавания по фото.",
        "I build and extend Swift apps with AI assistance. My projects include streaming model replies in ChatGPT App and photo identification in Plant Identifier.",
      ),
    ],
    [
      "AI",
      tr("ИИ и интеграции", "AI and integrations"),
      tr(
        "Настраиваю инструменты для ИИ-агентов через MCP и API. В NovaMarket связал поиск по документам с данными заказа, в In App Builder занимался подключением 183 интеграций.",
        "I connect agent tools through MCP and APIs. In NovaMarket I linked document search to order data. In App Builder I worked on connecting 183 integrations.",
      ),
    ],
    [
      "Product",
      tr("Анализ и проектирование", "Research and planning"),
      tr(
        "Работаю по готовому ТЗ или составляю его сам. Сравниваю продукты конкурентов, описываю путь пользователя и определяю критерии приёмки до начала разработки.",
        "I work from a brief or write it myself. I test competing products, map user flows and define acceptance criteria before development.",
      ),
    ],
    [
      "QA",
      tr("Проверка качества", "Quality assurance"),
      tr(
        "Тестирую бизнес-логику и REST API, разбираю логи и пишу тест-кейсы. Для поиска по базе знаний проверяю опечатки, разговорные вопросы и запросы без подходящего ответа.",
        "I test business logic and REST APIs, review logs and write test cases. For document search I check typos, informal questions and requests with no supported answer.",
      ),
    ],
    [
      "EdTech",
      tr("Преподавание", "Teaching"),
      tr(
        "Преподаю Scratch и frontend. Для курса из 12 занятий собрал локальную базу знаний с учебными проектами, стартовыми файлами и решениями для разбора.",
        "I teach Scratch and frontend development. For a 12-lesson course I built a local knowledge base with hands-on projects, starter files and reference solutions.",
      ),
    ],
  ];
  id("about").innerHTML =
    "<h2>" +
    tr("Опыт и подход", "How I work") +
    '</h2><div class="skills">' +
    rows
      .map(
        ([tag, title, text], i) =>
          "<article><small>0" +
          (i + 1) +
          " / " +
          tag +
          "</small><h3>" +
          title +
          "</h3><p>" +
          text +
          "</p></article>",
      )
      .join("") +
    "</div>";

  id("about").insertAdjacentHTML("beforeend",
    '<article id="qa" class="qa-proof"><div><small>QA / NOVAMARKET</small><h3>' +
    tr("Когда HTTP 200 скрывает ошибку", "When HTTP 200 hides an error") +
    '</h3><p>' + tr("Проверил API и мобильную форму. Семь проверок прошли. В восьмой сервис вернул HTTP 200 для пустого объекта со статусом invalid. Описал, как воспроизвести расхождение и что уточнить в контракте API.", "I tested the API and mobile form. Seven checks passed. In the eighth, an empty object returned HTTP 200 with an invalid status. I documented the steps and the contract decision this raises.") +
    '</p></div>' + link(tr("Тесты и отчёт", "Tests and report"), "https://github.com/lezikhin04-creator/qa-portfolio", "btn") + "</article>");
  id("contacts").innerHTML =
    "<h2>" +
    tr("Связаться со мной", "Get in touch") +
    '</h2><div class="actions">' +
    link("Telegram", tg, "btn") +
    link("LinkedIn", linked) +
    link("GitHub", git) +
    "</div><small>© 2026 " +
    name +
    "</small>";
  id("seek").ariaLabel = tr("Позиция видео", "Video position");
  id("full").ariaLabel = tr("На весь экран", "Full screen");
  id("full").innerHTML = icon("full");
  reel.ariaLabel = tr("Обзор проектов", "Project reel");
  update();
}
function language() {
  en = !en;
  try {
    localStorage.setItem("vl-language", en ? "en" : "ru");
  } catch {}
  let y = detail.scrollTop;
  let v = detail.querySelector("video");
  let at = v?.currentTime,
    active = v && !v.paused;
  render();
  if (detail.open) {
    route();
    detail.scrollTop = y;
    if (v) {
      let next = detail.querySelector("video");
      next.currentTime = at;
      if (active) next.play().catch(() => {});
    }
  }
}
id("lang").onclick = language;
const menu = id("menu");
function toggleMenu(show) {
  menu.setAttribute("aria-expanded", String(show));
  id("nav").classList.toggle("show", show);
}
menu.onclick = () => toggleMenu(!id("nav").classList.contains("show"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && id("nav").classList.contains("show")) {
    toggleMenu(false);
    menu.focus();
  }
});

const captions = {
  refund: [
    "Расчёт возврата по позиции заказа",
    "Refund calculation for one order item",
  ],
  ask: ["Запрос о возврате наушников", "Headphone return request"],
  result: [
    "Возврат денег и баллов по отдельности",
    "Cash and points refunded separately",
  ],
  citation: ["Проверка цитаты в регламенте", "Checking the original policy"],
  positions: [
    "Статусы двух товаров в заказе",
    "Two item statuses in one order",
  ],
  guide: ["Резервирование денег и списание", "Payment hold versus capture"],
  game: ["Центральный магазин", "Central store"],
  stall: ["Первый ларёк", "First kiosk"],
  stocked: ["Товар на полках", "Stock on the shelves"],
  automation: ["Автозакупки", "Automatic purchasing"],
  "third-store": ["Третий магазин", "Third store"],
};
function route() {
  if (zoom.open) zoom.close();

  const item = data.find((x) => x[0] === location.hash.slice(1));
  if (!item) {
    const last = detail.open && detail.dataset.current;
    detail.close();
    if (last) {
      const card = document.querySelector('a[href="#' + last + '"]');
      if (card) card.focus({ preventScroll: true });
    }
    id("inside").replaceChildren();
    sync();
    return;
  }
  const [k, n, stack, desc, pic, a, b, c, imgs, links, v] = item;
  detail.dataset.current = k;
  id("inside").innerHTML =
    '<div class="bar"><small>' +
    stack +
    '</small><button id="swap">' +
    (en ? "RU" : "EN") +
    '</button><button id="exit" aria-label="' +
    tr("Закрыть", "Close") +
    '">' +
    icon("x") +
    '</button></div><div class="body"><h2>' +
    n +
    "</h2><p>" +
    desc +
    " " +
    projectExample(k) +
    '</p><div class="actions">' +
    links +
    "</div>" +
    (v
      ? '<video controls muted playsinline poster="./m/' +
        v +
        '.jpg" src="./m/' +
        v +
        '.mp4"></video>'
      : pic
        ? media(pic, n)
        : projectView(k, item[11])) +
    webNotes(k) +
    (a
      ? (["novamarket", "store", "tutor", "cube"].includes(k)
          ? "<h3>" +
            (k === "cube"
              ? tr("Сценарий", "Use case")
              : tr("Задача", "Challenge")) +
            "</h3><p>" +
            a +
            "</p>"
          : "") +
        "<h3>" +
        (item[11]
          ? tr("Как устроено", "How it works")
          : tr("Мой вклад", "My role")) +
        "</h3><p>" +
        b +
        "</p>" +
        (c
          ? "<h3>" +
            (item[11]
              ? tr("Пример работы", "Example")
              : tr("Что получилось", "Outcome")) +
            "</h3><p>" +
            c +
            "</p>"
          : "")
      : "") +
    '<div class="shots">' +
    imgs
      .map((f, i) => media(f, captions[f] ? tr(...captions[f]) : n))
      .join("") +
    "</div></div>";
  detail.setAttribute("aria-labelledby", "caseTitle");
  $("#detail h2").id = "caseTitle";
  const controls = $("#detail .actions");
  if (k === "novamarket") {
    controls.innerHTML =
      '<button class="btn" id="tour">' +
      tr("Разбор возврата по шагам", "Walk through a refund") +
      icon("next") +
      "</button>";
    controls.insertAdjacentHTML(
      "beforeend",
      link("GitHub", git + "/novamarket-rag"),
    );
    id("tour").onclick = () =>
      showGallery("ask", ["ask", "result", "citation"]);
  } else if (k === "builder") {
    controls.innerHTML =
      "<small>" +
      tr(
        "Закрытый проект · схема интеграций",
        "Private project · integration diagram",
      ) +
      "</small>";
  }
  if (item[11] && k !== "anonwave" && k !== "tutor" && k !== "testsplint")
    controls.innerHTML =
      "<small>" +
      tr("iOS · Закрытый исходный код", "iOS · Private source code") +
      "</small>";
  if (k === "testsplint")
    controls.innerHTML =
      "<small>" +
      tr(
        "Прототип · закрытый исходный код",
        "Prototype · private source code",
      ) +
      "</small>";
  if (k === "anonwave")
    controls.innerHTML = link(
      tr("Пример взаимного выбора", "Mutual consent demo"),
      base + "anonwave-demo/",
      "btn",
    );
  id("exit").onclick = closeCase;
  id("swap").onclick = language;
  if (!detail.open) {
    detail.showModal();
    detail.scrollTop = 0;
  } else {
    id("swap").focus({ preventScroll: true });
  }
  sync();
}
function closeCase() {
  if (history.state?.case && history.length > 1) history.back();
  else {
    history.replaceState(
      null,
      "",
      location.pathname + location.search + "#projects",
    );
    route();
    id("projects").scrollIntoView();
  }
}
document.addEventListener("click", (e) => {
  let node = e.target.closest("[data-zoom]");
  if (node) showGallery(node.dataset.zoom);
  let a = e.target.closest(".card,.projectRow,.readCase");
  if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
    e.preventDefault();
    history.pushState({ case: true }, "", a.hash);
    route();
  }
});

function showGallery(
  key,
  files = Array.from(detail.querySelectorAll(".shot"), (x) => x.dataset.zoom),
) {
  let index = files.indexOf(key);
  const multiple = files.length > 1;
  id("big").innerHTML =
    '<button id="dismiss" aria-label="' +
    tr("Закрыть", "Close") +
    '">' +
    icon("x") +
    '</button><img id="photo"><div class="gallerybar">' +
    (multiple
      ? '<button id="prev" aria-label="' +
        tr("Назад", "Previous") +
        '">' +
        icon("next") +
        "</button>"
      : "") +
    '<span id="legend" aria-live="polite"></span>' +
    (multiple
      ? '<button id="forward" aria-label="' +
        tr("Далее", "Next") +
        '">' +
        icon("next") +
        "</button>"
      : "") +
    "</div>";
  function step(delta) {
    index = (index + files.length + delta) % files.length;
    let file = files[index],
      caption = captions[file]
        ? tr(...captions[file])
        : id("caseTitle").textContent;
    id("photo").src = "./m/" + file + ".png";
    id("photo").alt = caption;
    id("legend").textContent =
      (multiple ? index + 1 + " / " + files.length + " · " : "") + caption;
  }
  step(0);
  if (multiple) {
    id("prev").onclick = () => step(-1);
    id("forward").onclick = () => step(1);
  }
  id("dismiss").onclick = () => zoom.close();
  zoom.onkeydown = (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };
  let start;
  id("photo").ontouchstart = (e) => {
    start = e.touches.length === 1 ? e.touches[0].clientX : null;
  };
  id("photo").ontouchend = (e) => {
    if (start != null && window.visualViewport?.scale === 1) {
      let dx = e.changedTouches[0].clientX - start;
      if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
    }
  };
  zoom.onclick = (e) => {
    if (e.target === zoom || e.target === id("photo")) zoom.close();
  };
  zoom.ariaLabel = tr("Галерея", "Gallery");
  zoom.showModal();
}

detail.oncancel = (e) => {
  e.preventDefault();
  closeCase();
};
detail.onclick = (e) => {
  if (e.target === detail) closeCase();
};
window.onhashchange = route;
function update() {
  let t = reel.currentTime;
  id("clip").textContent =
    t === 0 && reel.paused
      ? tr("Обзор проектов", "Project reel")
      : t < 5
        ? "NovaMarket"
        : t < 10
          ? tr("От ларька до сети", "Kiosk to Chain")
          : t < 14.4
            ? "Vector One"
            : "Hurghada";
  id("time").textContent = "0:" + String(Math.floor(t)).padStart(2, "0");
  id("seek").value = (100 * t) / (reel.duration || 18);
  id("play").innerHTML = icon(reel.paused ? "play" : "pause");
  id("play").ariaLabel = reel.paused
    ? tr("Смотреть", "Play")
    : tr("Пауза", "Pause");
}
function sync() {
  if (wanted && visible && !detail.open && !document.hidden)
    reel.play().catch(() => update());
  else reel.pause();
}
new IntersectionObserver(([e]) => {
  visible = e.isIntersecting;
  sync();
}).observe(player);
document.onvisibilitychange = sync;
reel.onplay = reel.onpause = reel.ontimeupdate = update;
id("seek").oninput = (e) => {
  if (reel.duration) reel.currentTime = (e.target.value * reel.duration) / 100;
};
reel.onclick = id("play").onclick = () => {
  wanted = reel.paused;
  sync();
};
id("full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : player.requestFullscreen
      ? player.requestFullscreen()
      : reel.webkitEnterFullscreen?.();
render();
route();

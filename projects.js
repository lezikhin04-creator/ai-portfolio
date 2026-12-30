// Public project summaries only. No connection to the internal services.
function additionalProjects() {
  const item = (
    key,
    title,
    stack,
    description,
    problem,
    design,
    example,
    steps,
  ) => [
    key,
    title,
    stack,
    description,
    "",
    problem,
    design,
    example,
    [],
    "",
    null,
    steps,
  ];
  return [
    item(
      "chatgpt",
      "ChatGPT App",
      "iOS · Swift · AI",
      tr(
        "Чат с несколькими моделями, голосовым вводом и разбором документов.",
        "An AI chat client with multiple models, voice input and document support.",
      ),
      tr(
        "Как задать вопрос по документу с телефона и читать ответ по мере генерации?",
        "How can someone ask about a document on a phone and start reading before generation finishes?",
      ),
      tr(
        "В iOS-клиенте ввод, подготовка вложений и связь с моделями разделены. Модуль документов извлекает текст из Word, таблиц Excel и презентаций PowerPoint. Отдельные модули для Gemini и Anthropic передают фрагменты ответа в один интерфейс чата.",
        "The iOS client separates input, attachment processing and model access. A document reader extracts text from Word files, Excel sheets and PowerPoint slides. Separate Gemini and Anthropic clients stream response chunks to the same chat view.",
      ),
      tr(
        "Например, пользователь прикрепляет презентацию и просит краткое резюме. Приложение извлекает текст слайдов, передаёт его вместе с вопросом и постепенно выводит ответ. Генерацию можно остановить.",
        "For example, a user attaches slides and requests a summary. The app extracts the text, sends it with the question and displays the reply as it arrives. The user can cancel generation.",
      ),
      [
        tr("Вопрос и файл", "Question and file"),
        tr("Текст документа", "Document text"),
        tr("Выбранная модель", "Selected model"),
        tr("Ответ в чате", "Chat response"),
      ],
    ),
    item(
      "plant",
      "Plant Identifier",
      "iOS · Swift · SwiftData",
      tr(
        "Определение растения по фотографии с камеры и переход к рекомендациям по уходу.",
        "Identify a plant from a photo and open its care guide.",
      ),
      tr(
        "Человек фотографирует растение на прогулке. Сеть может пропасть, а снимок — оказаться недостаточно чётким.",
        "A person photographs a plant outside. Connectivity may drop, or the image may be too blurry.",
      ),
      tr(
        "Экран камеры передаёт фото сервису распознавания. Интерфейс различает сканирование, ожидание сети, успешный ответ и случай, когда вид определить не удалось. Для отложенных запросов предусмотрена очередь.",
        "The camera passes an image to an identification service. The interface distinguishes scanning, a queued request, a match and an inconclusive result. Pending requests wait for connectivity.",
      ),
      tr(
        "При успешном распознавании открывается карточка растения с информацией об уходе. Если совпадения нет, пользователь может сделать новый снимок.",
        "A successful match opens a plant profile with care instructions. If there is no match, the user can take another photo.",
      ),
      [
        tr("Камера", "Camera"),
        tr("Обработка фото", "Image processing"),
        tr("Распознавание", "Identification"),
        tr("Карточка растения", "Plant profile"),
      ],
    ),
    item(
      "tutor",
      tr("База знаний репетитора", "Tutor knowledge base"),
      "EdTech · Markdown · PowerShell",
      tr(
        "Локальный сайт курса из 12 занятий. Задания, стартовые файлы и решения собраны по темам.",
        "A local course site with 12 lessons, starter files and reference solutions.",
      ),
      tr(
        "К каждому уроку по frontend нужны план, материалы для ученика и готовый пример для проверки. Когда они лежат в разных папках, легко отправить не ту версию.",
        "Each frontend lesson needs a plan, student materials and a solution for review. Scattered folders make it easy to pick the wrong version.",
      ),
      tr(
        "Я разложил материалы по занятиям. Сценарий PowerShell читает описание курса и уроки в Markdown, затем обновляет данные локального сайта. Задания и эталонные проекты хранятся раздельно.",
        "I organized the materials by lesson. A PowerShell script reads the course outline and Markdown lessons, then refreshes the local site data. Assignments and reference projects stay separate.",
      ),
      tr(
        "На занятии «Кинозал» я открываю конспект и выдаю стартовые файлы. Готовый проект использую для разбора в конце занятия. Если меняю текст урока, достаточно запустить обновление сайта.",
        "For the cinema lesson, I open the notes and share starter files. I use the reference project for the final review. After editing a lesson, I run the site update.",
      ),
      [
        tr("План курса", "Course outline"),
        "Markdown",
        "PowerShell",
        tr("Сайт курса", "Course site"),
      ],
    ),
    item(
      "anonwave",
      "AnonWave",
      "Node.js · PostgreSQL · Telegram",
      tr(
        "Анонимный чат в браузере и Telegram с возможностью встретиться снова по взаимному согласию.",
        "Anonymous web and Telegram chat with mutual opt-in to reconnect.",
      ),
      tr(
        "Собеседники хотят продолжить знакомство, сохранив личные контакты в тайне. Для этого оба должны подтвердить интерес.",
        "Two people want to reconnect without exchanging contact details. Both need to opt in.",
      ),
      tr(
        "Сайт и адаптер Telegram используют общую логику диалога. Сервер обрабатывает взаимный выбор, сохраняет связи в PostgreSQL и ведёт журнал операций с данными. Для модерации предусмотрен отдельный доступ.",
        "The website and Telegram adapter share conversation logic. The backend handles mutual choices, stores connections in PostgreSQL and records privacy operations. Moderators use separate access.",
      ),
      tr(
        "Когда оба выбирают «Ещё увидимся», связь сохраняется. Проект работает локально. Для публичного запуска нужно подключить внешние сервисы и проверить окружение.",
        "If both choose to meet again, their connection is saved. The project runs locally. A public deployment still requires external providers and environment testing.",
      ),
      [
        tr("Сайт или Telegram", "Web or Telegram"),
        tr("Общий чат", "Shared chat"),
        tr("Взаимный выбор", "Mutual opt-in"),
        "PostgreSQL",
      ],
    ),
    ...[
      [
        "cube",
        "CubeSolver",
        "iOS · 3D",
        tr(
          "Распознавание цветов кубика и пошаговый разбор решения.",
          "Cube color recognition and a step-by-step solution.",
        ),
        tr(
          "Камера считывает цвета граней. Их можно поправить вручную перед расчётом ходов.",
          "The camera captures face colors. Users can correct them before solving.",
        ),
        tr(
          "Модуль кубика хранит состояние граней. 3D-сцена воспроизводит повороты по шагам, а таймер позволяет тренировать сборку.",
          "A cube engine stores face states. A 3D scene plays moves step by step, with a timer for practice.",
        ),
      ],
      [
        "mirror",
        "Screen Mirroring",
        "iOS · ReplayKit",
        tr(
          "Передача экрана iPhone на другое устройство.",
          "Share an iPhone screen with another device.",
        ),
        tr(
          "Приложение ищет доступные приёмники и проверяет их совместимость.",
          "The app discovers receivers and checks compatibility.",
        ),
        tr(
          "ReplayKit захватывает экран, а модуль сеанса управляет передачей. Для диагностики соединения предусмотрена отдельная проверка.",
          "ReplayKit captures the screen while a session module manages streaming. A separate diagnostic checks connectivity.",
        ),
      ],
      [
        "car",
        "CarPlay",
        "iOS · Navigation",
        tr(
          "Маршруты, голосовые подсказки и музыка на одном экране.",
          "Routes, spoken directions and music in one dashboard.",
        ),
        tr(
          "На общей панели собраны карта, подсказки по маршруту и плеер.",
          "A dashboard combines the map, route prompts and player.",
        ),
        tr(
          "Сервисы построения маршрута и голосового сопровождения отделены от воспроизведения музыки. Для карт предусмотрено офлайн-хранилище.",
          "Routing and voice guidance run separately from music playback. Maps have their own offline storage.",
        ),
      ],
      [
        "period",
        "Period Tracker",
        "iOS · HealthKit",
        tr(
          "Календарь цикла с дневником и синхронизацией с часами.",
          "Cycle calendar with a diary and watch sync.",
        ),
        tr(
          "Пользователь отмечает события в календаре и просматривает историю.",
          "Users record events in a calendar and review their history.",
        ),
        tr(
          "Записи хранятся отдельно от модуля расчёта цикла. Интерфейс строит календарь и графики, а синхронизацией с часами занимается отдельный компонент.",
          "Records are separate from cycle calculations. The UI renders a calendar and charts, while a dedicated component handles watch sync.",
        ),
      ],
      [
        "pressure",
        "Blood Pressure",
        "iOS · Swift",
        tr(
          "Дневник показателей давления с историей и напоминаниями.",
          "Blood pressure log with history and reminders.",
        ),
        tr(
          "Пользователь сохраняет показатели и просматривает их по датам.",
          "Users record readings and review them by date.",
        ),
        tr(
          "Слой хранения передаёт записи на сводный экран и в подробную историю. Расписание напоминаний хранится отдельно.",
          "A storage layer feeds readings into summary cards and a detailed history view. Reminders have a separate schedule.",
        ),
      ],
    ].map(([k, n, s, d, a, b]) => item(k, n, s, d, a, b, "", [])),
  ];
}
function webNotes(k) {
  const notes = {
    vector: [
      tr(
        "Я привязал перемещение камеры и разборку 3D-модели к прокрутке страницы. React выводит описание текущей детали, а Three.js отвечает за положение компонентов в сцене.",
        "I tied camera movement and the 3D teardown to scroll progress. React renders the current description while Three.js positions parts in the scene.",
      ),
      tr(
        "Прокрутите от корпуса до видеокарты. Деталь отделяется от сборки, рядом появляются её характеристики.",
        "Scroll from the case to the graphics card. The part separates from the build as its specs come into view.",
      ),
    ],
    buyer: [
      tr(
        "Я объединил позиции заявки, предложения поставщиков и счёт в одной карточке. Данные для трёх состояний загружаются из JSON. На телефоне строки таблицы превращаются в карточки.",
        "I combined request lines, supplier offers and an invoice in one view. JSON provides three stages of the request. On phones, table rows become labeled cards.",
      ),
      tr(
        "Переключите состояние с подбора товаров на готовое предложение и сравните его с исходной заявкой.",
        "Switch from product selection to the completed offer and compare it with the initial request.",
      ),
    ],
    Grant: [
      tr(
        "Витрина разделяет розничный и оптовый сценарии. Из каталога с фильтрами покупатель переходит к галерее изделия, выбору размера и корзине.",
        "The storefront separates retail and wholesale flows. Filters lead from the catalog to a product gallery, size selection and cart.",
      ),
    ],
    Luxor: [
      tr(
        "Выбранный размер переносится из карточки товара в корзину. Покупатель проверяет состав заказа и проходит тестовое оформление.",
        "The selected size follows each product into the cart. Shoppers review their items and complete a demo checkout.",
      ),
    ],
    Borovaya: [
      tr(
        "Каталог с фильтрами связан с корзиной и формой доставки. Покупатель выбирает воду и проверяет заказ перед оформлением.",
        "A filterable catalog connects to the cart and delivery form. Shoppers choose water and review the order before checkout.",
      ),
    ],
    Hurghada: [
      tr(
        "Поиск по городскому справочнику ведёт к карточкам мест. Для экскурсий доступен демонстрационный сценарий бронирования.",
        "City search leads to place listings. Excursions include a sample booking flow.",
      ),
    ],
    Lookscout: [
      tr(
        "Страницы услуг связаны с примерами работ, тарифами и формой обращения в агентство.",
        "Service pages connect the portfolio, pricing and inquiry form.",
      ),
    ],
  };
  const n = notes[k];
  return n
    ? "<h3>" +
        tr("Как устроено", "How it works") +
        "</h3><p>" +
        n[0] +
        "</p>" +
        (n[1]
          ? "<h3>" +
            tr("Что попробовать", "Try it") +
            "</h3><p>" +
            n[1] +
            "</p>"
          : "")
    : "";
}
let channel = 0;
function bridge() {
  const variants = [
    [
      tr("Текст", "Text"),
      ["OpenAI API", "AI Bridge", "Router", "GLM"],
      tr(
        "Чат уже умеет отправлять запросы к GPT. Через роутер текст может сгенерировать GLM, а приложение получит ответ в формате OpenAI. Тот же принцип работает с форматами Claude и Gemini.",
        "A chat app already speaks the GPT API. The router can send the request to GLM and return its reply in OpenAI format. The same principle applies to Claude and Gemini formats.",
      ),
    ],
    [
      tr("Локальная модель", "Local model"),
      [
        tr("Приложение", "App"),
        "AI Bridge",
        tr("Локальная модель", "Local model"),
        tr("Ответ", "Reply"),
      ],
      tr(
        "Если для задачи настроена локальная модель, приложение обращается к ней через тот же API. Для пользователя экран чата остаётся прежним.",
        "When a local model is configured for a task, the app reaches it through the same API. The user keeps the same chat screen.",
      ),
    ],
    [
      tr("Видео", "Video"),
      [
        tr("Описание или фото", "Prompt or photo"),
        "AI Bridge",
        tr("Очередь задач", "Job queue"),
        "MP4",
      ],
      tr(
        "Приложение отправляет описание или изображение и получает номер задачи. По нему можно следить за ходом генерации, а после завершения скачать ролик в MP4.",
        "The app sends a prompt or image and gets a job ID. It checks progress using that ID and downloads the MP4 when the job finishes.",
      ),
    ],
  ];
  id("bridge").innerHTML =
    `<div class="bridgePanel"><div class="bridgeIntro"><small>${tr("ИИ-инфраструктура", "AI infrastructure")}</small><h2>Router <em>+</em> AI Bridge</h2><p>${tr("Я участвовал в разработке единого API для приложений. AI Bridge принимает запросы на обработку текста, изображений и голоса. Маршрутизатор направляет запрос к подходящей модели.", "I contributed to a shared API for apps. AI Bridge accepts text, image and voice requests. The router sends them to the appropriate model.")}</p><p>${tr("Для типовых задач можно выбрать модель с более низкой ценой за токен и сохранить существующий код чата.", "For routine tasks, a model with a lower price per token can reduce costs while keeping the existing chat code.")}</p></div>
 <div class="flow"><div class="switches" role="group" aria-label="${tr("Сценарии API", "API scenarios")}">${variants.map(([title], i) => '<button type="button" aria-pressed="' + (i === channel) + '">' + title + "</button>").join("")}</div>
 <div aria-live="polite" id="path"></div></div></div>`;
  const btns = id("bridge").querySelectorAll("button");
  function draw(i) {
    channel = i;
    btns.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    id("path").innerHTML =
      '<div class="path">' +
      variants[i][1]
        .map((word) => "<span>" + word + "</span>")
        .join(icon("next")) +
      "</div><p>" +
      variants[i][2] +
      "</p>";
  }
  btns.forEach((button, i) => (button.onclick = () => draw(i)));
  draw(channel);
}
function illustration(k) {
  const paths = {
    chatgpt:
      '<path d="M-42 -27 Q-42 -37 -30 -37H16Q29 -37 29 -24V1Q29 12 16 12H-12L-28 25V12H-32Q-42 12 -42 2Z"/><path d="M-27 -18H10M-27 -7H-6M-10 25H12L30 38V25Q43 25 43 13V-8"/>',
    plant:
      '<path d="M-35 -20V-34H-20M35 -20V-34H20M35 20V34H20M-35 20V34H-20M-18 20L12 -9M-10 13C-26 -11 6 -11 18 -22C24 5 11 18 -10 13Z"/>',
    tutor:
      '<path d="M0 30Q-12 19 -41 22V-28Q-12 -31 0 -20Q12 -31 41 -28V22Q12 19 0 30V-20M-31 -14L-12 -11M-31 -2L-12 1M12 -11L31 -14M12 1L31 -2"/>',
  };
  return (
    '<div class="sketch ' +
    k +
    'Art" aria-hidden="true"><svg viewBox="-100 -55 200 110" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">' +
    paths[k] +
    "</svg></div>"
  );
}
function compact([k, n, stack, d]) {
  return (
    '<a href="#' +
    k +
    '" class="projectRow"><span>' +
    n +
    "</span><p>" +
    d +
    "</p>" +
    icon("ext") +
    "</a>"
  );
}
function projectView(k, steps) {
  if (k === "builder") return graph();
  if (!steps?.length) return "";
  return (
    '<div class="steps">' +
    steps
      .map(
        (x, i) =>
          "<div><small>0" + (i + 1) + "</small><span>" + x + "</span></div>",
      )
      .join("") +
    "</div>"
  );
}

// Independent browser illustration of a color-by-number grid.
function splintCase() {
  return [
    "testsplint",
    "TestSplint",
    "Telegram Mini App · TypeScript",
    tr(
      "Раскраска по номерам в Telegram. Можно выбрать картину из каталога или превратить свою фотографию в пиксельную мозаику.",
      "A paint-by-number Telegram Mini App. Pick a picture from the catalog or turn a personal photo into pixel art.",
    ),
    "",
    tr(
      "Как превратить фотографию с тысячами оттенков в раскраску, которую удобно заполнять на небольшом экране и продолжать позже?",
      "How do you turn a photo with thousands of shades into a grid that is easy to color on a phone and resume later?",
    ),
    tr(
      "Интерфейс на React и TypeScript работает внутри Telegram. Пользователь выбирает квадратный фрагмент JPEG, PNG или WebP. API на Node.js и Fastify передаёт файл отдельному процессу. Библиотека Sharp подготавливает изображение, а алгоритм группирует близкие оттенки и присваивает каждой клетке номер цвета.",
      "The React and TypeScript interface runs inside Telegram. The user crops a square from a JPEG, PNG or WebP file. A Node.js and Fastify API passes it to an isolated worker. Sharp prepares the image, then the algorithm groups similar colors and assigns a palette number to each cell.",
    ),
    tr(
      "Для сетки 32 × 32 доступны до 10 цветов, для 48 × 48 — до 14, а для 64 × 64 — до 18. Приложение рисует сетку на Canvas. Сервер проверяет прогресс и сохраняет его в PostgreSQL. Готовая работа попадает в личную коллекцию.",
      "A 32 × 32 grid supports up to 10 colors, 48 × 48 up to 14 and 64 × 64 up to 18. The app renders the grid on Canvas. The server validates progress and stores it in PostgreSQL. Completed pictures go into a personal collection.",
    ),
    [],
    "",
    null,
    [
      tr("Фотография", "Photo"),
      tr("Кадрирование", "Square crop"),
      tr("Сетка и палитра", "Grid and palette"),
      tr("Раскраска", "Color by number"),
    ],
  ];
}
let pixelSize = 48;
function splintFeature() {
  const host = document.createElement("div");
  host.className = "splint";
  host.innerHTML = `<div class="pixelStage"><canvas id="sample" role="img" aria-label="${tr("Пиксельный закат над озером", "Pixel sunset over a lake")}"></canvas><div id="swatches" aria-hidden="true"></div></div>
 <div class="pixelInfo"><small>Telegram Mini App · React · Fastify · Sharp</small>
 <h3>TestSplint</h3><p>${tr("Фотография превращается в раскраску по номерам. Чем мельче сетка, тем больше деталей и оттенков можно сохранить.", "Turn a photo into a paint-by-number picture. A finer grid can retain more detail and more colors.")}</p>
 <div class="switches" role="group" aria-label="${tr("Размер сетки", "Grid size")}">${[32, 48, 64].map((n) => '<button data-size="' + n + '">' + n + " × " + n + "</button>").join("")}</div>
 <div class="sampleText" aria-live="polite"></div>
 <a href="#testsplint" class="readCase">${tr("Как работает API", "How the API works")}${icon("next")}</a></div>`;
  id("projects").append(host);
  const canvas = id("sample"),
    ctx = canvas.getContext("2d");
  const colors = [
    "#302445",
    "#46305e",
    "#623970",
    "#83416f",
    "#b0506c",
    "#de6260",
    "#fa8051",
    "#ffab5c",
    "#ffcf79",
    "#ffe4a0",
    "#fff4ca",
    "#b85a66",
    "#854365",
    "#5b3a59",
    "#332847",
    "#221d35",
    "#17192b",
    "#10121d",
  ];
  function draw(n) {
    pixelSize = n;
    canvas.width = canvas.height = n;
    const palette = {
      32: [0, 2, 4, 6, 8, 10, 12, 14, 16, 17],
      48: [0, 1, 2, 4, 5, 6, 7, 8, 10, 12, 13, 14, 16, 17],
      64: colors.map((_, i) => i),
    }[n];
    const put = (x, y, k) => {
      ctx.fillStyle =
        colors[
          palette.reduce((a, b) => (Math.abs(a - k) < Math.abs(b - k) ? a : b))
        ];
      ctx.fillRect(x, y, 1, 1);
    };
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) / n,
          y = (j + 0.5) / n;
        let k = Math.floor(2 + 10 * y);
        if (
          y < 0.29 &&
          Math.sin(i * 101.17 + j * 39.31 + i * j * 4.13) > 0.99965
        )
          k = 9;
        if (Math.hypot(x - 0.61, y - 0.37) < 0.154) k = y < 0.34 ? 10 : 9;
        if (y > 0.46 + 0.09 * Math.cos(x * 9 + 1) + 0.025 * Math.sin(x * 31))
          k = 12;
        if (y > 0.51 + 0.085 * Math.sin(x * 11 - 2) + 0.02 * Math.cos(x * 24))
          k = 14;
        if (y > 0.59) {
          const wave = Math.sin(37 * j + i * 0.8) + Math.sin(125 * j - i * 0.3);
          k =
            Math.abs(x - 0.61) < (0.13 + 0.065 * wave) * (1.4 - y)
              ? wave > 0.55
                ? 9
                : 7
              : Math.floor(11 + 7 * (y - 0.59) + wave * 0.65);
        }
        if (y > 0.7 + 0.3 * Math.sin(x * 3.75) - 0.1 * Math.cos(x * 5)) k = 16;
        if (y > 0.93 + 0.06 * Math.sin(x * 10) - x * 0.11) k = 17;
        put(i, j, k);
      }
    for (const [x, y, h] of [
      [0.04, 0.72, 0.37],
      [0.15, 0.83, 0.48],
      [0.26, 0.88, 0.34],
      [0.35, 0.95, 0.28],
      [0.86, 0.76, 0.27],
      [0.95, 0.72, 0.41],
      [0.76, 0.9, 0.21],
    ]) {
      let cx = Math.round(x * n),
        top = Math.round((y - h) * n);
      for (let row = 0; row < h * n; row++) {
        const rise = row / (n * h);
        const w = Math.floor(
          n * h * (0.03 + rise * 0.19) * (1 - (((1 - rise) * 4) % 1) * 0.53),
        );
        for (let i = -w; i <= w; i++) put(cx + i, top + row, 17);
      }
    }
    id("swatches").innerHTML = palette
      .map((k) => '<span style="background:' + colors[k] + '"></span>')
      .join("");
    host
      .querySelectorAll("button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(+b.dataset.size === n)),
      );
    host.querySelector(".sampleText").textContent = tr(
      "Пример сетки · " +
        (n * n).toLocaleString("ru") +
        " клеток · до " +
        palette.length +
        " цветов",
      "Sample grid · " +
        (n * n).toLocaleString("en") +
        " cells · up to " +
        palette.length +
        " colors",
    );
  }
  host
    .querySelectorAll("button")
    .forEach((b) => (b.onclick = () => draw(+b.dataset.size)));
  draw(pixelSize);
}

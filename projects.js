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
      ["OpenAI API", "AI Bridge", "OD Router", "GLM"],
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
    `<div class="bridgePanel"><div class="bridgeIntro"><small>${tr("ИИ-инфраструктура", "AI infrastructure")}</small><h2>OD Router <em>+</em> AI Bridge</h2><p>${tr("Я участвовал в разработке единого API для приложений. AI Bridge принимает запросы на обработку текста, изображений и голоса. OD Router направляет запрос к подходящей модели.", "I contributed to a shared API for apps. AI Bridge accepts text, image and voice requests. OD Router sends them to the appropriate model.")}</p><p>${tr("Для типовых задач можно выбрать модель с более низкой ценой за токен и сохранить существующий код чата.", "For routine tasks, a model with a lower price per token can reduce costs while keeping the existing chat code.")}</p></div>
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

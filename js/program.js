// Моя ОП. Скрипт читает data/program.json и заполняет страницу program.html.

// Находим скрытый блок страницы, строку состояния, список людей и шаблон карточки.
const programContent = document.querySelector('#program-content');
const programStatus = document.querySelector('#program-status');
const peopleList = document.querySelector('#people-list');
const personTemplate = document.querySelector('#person-template');

// Создаём ссылку внутри пункта списка. Эту функцию используют для почты и остальных ссылок.
function addLink(list, label, url) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = url;
  link.textContent = label;
  item.append(link);
  list.append(item);
}

// Для каждого человека копируем HTML-шаблон и заполняем его полями из JSON.
function showPerson(person) {
  const card = personTemplate.content.cloneNode(true);
  card.querySelector('.person-role').textContent = person.role;
  card.querySelector('h3').textContent = person.name;

  // Показываем портрет, когда задан путь. При ошибке загрузки изображения скрываем его блок.
  if (person.photo) {
    const portrait = card.querySelector('.portrait');
    const image = portrait.querySelector('img');
    image.src = person.photo;
    image.alt = person.name;
    image.addEventListener('error', () => { portrait.hidden = true; });
    portrait.hidden = false;
  }

  const links = card.querySelector('.person-links');
  // Ссылка mailto открывает почтовое приложение с адресом получателя.
  if (person.email) addLink(links, person.email, 'mailto:' + person.email);

  // Берём ссылки на работы и профили из массива links в JSON.
  for (const link of person.links) {
    addLink(links, link.label, link.url);
  }

  // Добавляем заполненную карточку в сетку на странице.
  peopleList.append(card);
}

async function loadProgram() {
  try {
    // Запрашиваем JSON, проверяем код ответа и читаем объект программы.
    const response = await fetch('data/program.json');
    if (!response.ok) throw new Error('Не удалось загрузить программу');
    const program = await response.json();

    // Подставляем название, описание и адрес программы в элементы с нужными id.
    document.querySelector('#program-name').textContent = program.name;
    document.querySelector('#program-description').textContent = program.description;
    document.querySelector('#program-link').href = program.url;
    // Вызываем showPerson для каждого человека из массива people.
    program.people.forEach(showPerson);

    // Показываем готовую страницу и скрываем сообщение о загрузке.
    programContent.hidden = false;
    programStatus.hidden = true;
  } catch {
    // При ошибке оставляем статус видимым и объясняем, как повторить загрузку.
    programStatus.textContent = 'Не удалось загрузить сведения. Откройте сайт через HTTP и обновите страницу.';
  }
}

// Запускаем загрузку при открытии страницы.
loadProgram();

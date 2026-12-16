// Галерея. Скрипт читает data/photos.json и строит карточки на странице gallery.html.

// Находим в HTML список карточек, строку состояния и шаблон одной карточки.
const gallery = document.querySelector('#photo-list');
const galleryStatus = document.querySelector('#gallery-status');
const photoTemplate = document.querySelector('#photo-template');

async function loadGallery() {
  try {
    // fetch запрашивает файл. await ждёт ответ, затем response.json() читает данные как массив объектов.
    const response = await fetch('data/photos.json');
    // Проверяем HTTP-ответ. Например, при 404 переходим к обработке ошибки.
    if (!response.ok) throw new Error('Не удалось загрузить галерею');
    const photos = await response.json();

    for (const photo of photos) {
      // Копируем содержимое template целиком, вместе с изображением, заголовком и абзацем.
      const card = photoTemplate.content.cloneNode(true);
      const image = card.querySelector('img');
      // Берём путь к снимку и его текстовое описание из текущего объекта JSON.
      image.src = photo.image;
      image.alt = photo.alt;

      // Заполняем текст и вставляем готовую копию в видимый список.
      card.querySelector('h3').textContent = photo.title;
      card.querySelector('p').textContent = photo.description;
      gallery.append(card);
    }

    // После успешной загрузки убираем сообщение о загрузке.
    galleryStatus.hidden = true;
  } catch {
    // Если запрос или чтение JSON завершились ошибкой, показываем сообщение в том же элементе.
    galleryStatus.textContent = 'Не удалось загрузить карточки. Откройте сайт через HTTP и обновите страницу.';
  }
}

// Запускаем загрузку при открытии страницы.
loadGallery();

// Простой include-loader. Подгружает HTML-файлы по data-include атрибуту.
// Работает на любом статическом хостинге (но для локального открытия через
// file:// нужен http-сервер: `python3 -m http.server` или Live Server в VS Code).

(async function () {
  const placeholders = document.querySelectorAll('[data-include]');

  await Promise.all(
    Array.from(placeholders).map(async (el) => {
      const path = el.getAttribute('data-include');
      try {
        const res = await fetch(path);
        if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
        el.outerHTML = await res.text();
      } catch (err) {
        console.error(err);
        el.innerHTML = `<!-- include error: ${path} -->`;
      }
    })
  );

  // После того как все секции загружены, инициализируем плавный скролл
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

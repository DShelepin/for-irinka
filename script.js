// Собираем все страницы автоматически
const allPages = ['cover', ...document.querySelectorAll('.page')].map((el, i) => 
  i === 0 ? document.querySelector('.cover') : el
);

let current = 0;

function showPage(index) {
  allPages.forEach(function(el) {
    el.style.opacity = '0';
    el.style.transition = 'all 0.5s ease';
    setTimeout(function() { el.style.display = 'none'; }, 500);
  });

  setTimeout(function() {
    allPages[index].style.display = 'block';
    setTimeout(function() { allPages[index].style.opacity = '1'; }, 50);
  }, 500);
}

// Кнопка на обложке
document.querySelector('.cover button').addEventListener('click', function() {
  current = 1;
  showPage(current);
});

// Кнопки "Дальше"
document.querySelectorAll('.next-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    current++;
    showPage(current);
  });
});
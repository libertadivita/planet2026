document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('theme-toggle');
  
  // Если кнопки нет на странице, выходим
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    
    if (isLight) {
      localStorage.setItem('theme', 'light');
      document.documentElement.setAttribute('data-bs-theme', 'light');
      toggleBtn.textContent = '☀️'; // Меняем иконку на солнце
    } else {
      localStorage.setItem('theme', 'dark');
      document.documentElement.setAttribute('data-bs-theme', 'dark');
      toggleBtn.textContent = '🌙'; // Меняем иконку на луну
    }
  });
});
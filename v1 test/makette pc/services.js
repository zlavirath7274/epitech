const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.project-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.getAttribute('data-project');

    tabs.forEach((item) => item.classList.remove('active'));
    tab.classList.add('active');

    panels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === target);
    });
  });
});

// Affiche la première carte au démarrage
const firstPanel = document.querySelector('.project-panel');
if (firstPanel) {
  firstPanel.classList.add('active');
}

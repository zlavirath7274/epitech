const achievements = [
  {
    id: 1,
    title: "Logos v1",
    date: "Dec 2025",
    image: "img/altumcode-XMFZqrGyV-Q-unsplash.jpg",  
    description:
      " Logos est une IA conçue pour maîtriser la structure de la connaissance et la résolution de problèmes à tous les niveaux.",
    tag: "Academic"
  },
  {
  id: 2,
  title: "Lorem Ipsum Dolor",
  date: "Dec 2025",
  image: "img/christopher-gower-m_HRfLhgABo-unsplash.jpg",
  description: "Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  tag: "Creative"
},
{
  id: 3,
  title: "pathos v1",
  date: "Dec 2025",
  image: "img/emile-perron-xrVDYZRGdw4-unsplash.jpg",
  description: "Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  tag: "Co-Curricular"
},
{
  id: 4,
  title: "Lorem Ipsum Dolor",
  date: "Dec 2025",
  image: "img/glen-carrie-TfzeRFtlkFA-unsplash.jpg",
  description: "Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  tag: "Academic"
},
{
  id: 5,
  title: "Lorem Ipsum Dolor",
  date: "Dec 2025",
  image: "img/karl-pawlowicz-QUHuwyNgSA0-unsplash.jpg",
  description: "Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  tag: "Creative"
},
{
  id: 6,
  title: "Lorem Ipsum Dolor",
  date: "Dec 2025",
  image: "img/luca-bravo-XJXWbfSo2f0-unsplash.jpg",
  description: "Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  tag: "Co-Curricular"
},
  {
    id: 7,
    title: "Lorem Ipsum Dolor",
    date: "Dec 2025",
    image:
      "https://i.pinimg.com/736x/d6/15/8f/d6158f1287b75404eff5b492ba0a953e.jpg",
    description:
      "Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    tag: "Academic"
  },
  {
    id: 8,
    title: "zahoraga v1",
    date: "Dec 2025",
    image:
      "https://i.pinimg.com/1200x/65/4b/4b/654b4bcd897f6d320e91544f56b950f3.jpg",
    description:
      "Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    tag: "Creative"
  },
  {
    id: 9,
    title: "sohelv1",
    date: "Dec 2025",
    image:
      "https://i.pinimg.com/736x/88/f4/fc/88f4fcae1a2653bc5ea1797e2f419b70.jpg",
    description:
      "Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    tag: "Co-Curricular"
  }
];

let activeIndex = 0;
const total = achievements.length;
const stage = document.getElementById("carousel-stage");
const dotsContainer = document.getElementById("pagination-dots");

// 1. Initial Render (Run Once)
function init() {
  achievements.forEach((item, index) => {
    // Create the card
    const card = document.createElement("div");
    card.className = "carousel-card";
    card.id = `card-${index}`;
    card.onclick = () => {
      activeIndex = index;
      update();
    };

    card.innerHTML = `
      <div class="card-image" style="background-image: url('${item.image}')">
      </div>
      <div class="card-content">
        <div class="card-header">
          <h3>${item.title}</h3>
          <span class="tag-pill">${item.tag}</span>
        </div>
        <p>${item.description}</p>
        <div class="card-footer"><small>${item.date}</small></div>
      </div>
    `;
    stage.appendChild(card);

    // Create the dot
    const dot = document.createElement("div");
    dot.className = "dot";
    dot.id = `dot-${index}`;
    dot.onclick = () => {
      activeIndex = index;
      update();
    };
    dotsContainer.appendChild(dot);
  });

  update(); // First placement
}

// 2. The "Update" function (Triggers the smooth transition)
function update() {
  achievements.forEach((_, index) => {
    const card = document.getElementById(`card-${index}`);
    const dot = document.getElementById(`dot-${index}`);

    // Circular Offset Math
    let offset = index - activeIndex;
    if (offset > Math.floor(total / 2)) offset -= total;
    if (offset < -Math.floor(total / 2)) offset += total;

    // Apply classes based on offset
    let positionClass = "hidden";
    if (offset === 0) positionClass = "active";
    else if (offset === -1) positionClass = "left";
    else if (offset === 1) positionClass = "right";
    else if (offset < -1) positionClass = "far-left";
    else if (offset > 1) positionClass = "far-right";

    card.className = `carousel-card ${positionClass}`;
    dot.className = `dot ${index === activeIndex ? "active" : ""}`;
  });
}

// Navigation
const next = () => {
  activeIndex = (activeIndex + 1) % total;
  update();
};
const prev = () => {
  activeIndex = (activeIndex - 1 + total) % total;
  update();
};

document.getElementById("next-btn").onclick = next;
document.getElementById("prev-btn").onclick = prev;

// Keyboard Support
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

init();

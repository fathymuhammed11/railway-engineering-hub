const academicYears = [
  { id: 1, title: "First Year", terms: ["First Term", "Second Term"] },
  { id: 2, title: "Second Year", terms: ["First Term", "Second Term"] },
  { id: 3, title: "Third Year", terms: ["First Term", "Second Term"] },
  { id: 4, title: "Fourth Year", terms: ["First Term", "Second Term"] }
];

const yearsGrid = document.getElementById("yearsGrid");
const backdrop = document.getElementById("modalBackdrop");
const termsGrid = document.getElementById("termsGrid");

academicYears.forEach((year) => {
  const card = document.createElement("button");
  card.className = "year-card";
  card.innerHTML = `
    <span class="year-number">ACADEMIC YEAR 0${year.id}</span>
    <h3>${year.title}</h3>
    <p>Explore courses and study resources</p>
    <div class="card-bottom"><span>2 SEMESTERS</span><span class="arrow">→</span></div>
  `;
  card.addEventListener("click", () => openYear(year));
  yearsGrid.appendChild(card);
});

function openYear(year) {
  document.getElementById("modalEyebrow").textContent = `ACADEMIC YEAR 0${year.id}`;
  document.getElementById("modalTitle").textContent = year.title;
  termsGrid.innerHTML = "";
  year.terms.forEach((term, index) => {
    const termCard = document.createElement("button");
    termCard.className = "term-card";
    termCard.innerHTML = `<strong>${term}</strong><span>Course collection</span><b>0 Subjects</b>`;
    termCard.addEventListener("click", () => {
      alert(`${year.title} · ${term}\n\nNo subjects have been added yet. You can add your subjects when you are ready.`);
    });
    termsGrid.appendChild(termCard);
  });
  backdrop.hidden = false;
  document.getElementById("closeModal").focus();
}
function closeModal() { backdrop.hidden = true; }
document.getElementById("closeModal").addEventListener("click", closeModal);
backdrop.addEventListener("click", (event) => { if (event.target === backdrop) closeModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
document.getElementById("yearNow").textContent = new Date().getFullYear();

const projectForm = document.getElementById("projectForm");
const projectContainer = document.getElementById("projectContainer");
const searchInput = document.getElementById("searchInput");
// ADD NEW PROJECT
projectForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const image = document.getElementById("image").value;
 // CREATE CARD
  const projectCard = document.createElement("div");
  projectCard.classList.add("project-card");

  projectCard.innerHTML = `
    <img src="${image}" alt="${title}">
    <div class="project-info">
     <h3>${title}</h3>
      <p>${description}</p>
        </div>
  `;
 projectContainer.appendChild(projectCard);

  // RESET FORM
  projectForm.reset();
});

// SEARCH PROJECTS
searchInput.addEventListener("keyup", function () {
  const searchValue = searchInput.value.toLowerCase();

  const projects = document.querySelectorAll(".project-card");
  projects.forEach((project) => {
    const title = project.querySelector("h3").textContent.toLowerCase();

    if (title.includes(searchValue)) {
      project.style.display = "block";
    } else {
      project.style.display = "none";
    }
  });
});
async function loadStarredRepositories() {
  const list = document.querySelector("#starred");
  const status = document.querySelector("#status");

  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status})`);
    }

    const repositories = await response.json();

    repositories.forEach(({ name, starred }) => {
      const item = document.createElement("li");
      const repository = document.createElement("strong");
      const date = document.createElement("span");

      repository.textContent = name;
      date.className = "starred-date";
      date.textContent = ` — starred ${starred}`;

      item.append(repository, date);
      list.appendChild(item);
    });
  } catch (error) {
    status.textContent = "Unable to load starred repositories.";
    console.error(error);
  }
}

loadStarredRepositories();
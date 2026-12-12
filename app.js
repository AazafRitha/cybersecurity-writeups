const articles = [
  {
    title: "Cache Me Outside — TryHackMe OSINT Write-up",
    description: "Trace a retired hacker through public clues, from a Komoot profile and GitHub commit history to social posts and a tram stop.",
    topic: "OSINT",
    topicId: "osint",
    platform: "TryHackMe",
    date: "2026-06-10",
    readTime: "8 min read",
    tags: ["OSINT", "TryHackMe", "Investigation"],
    medium: "https://medium.com/@jamahiraazafritha/cache-me-outside-tryhackme-osint-writeup-222f56653d3d"
  },
  {
    title: "Missing Person — TryHackMe OSINT Write-up",
    description: "Follow photo clues, EXIF metadata, event details, maps, and social profiles to connect the locations in this investigation room.",
    topic: "OSINT",
    topicId: "osint",
    platform: "TryHackMe",
    date: "2026-06-11",
    readTime: "9 min read",
    tags: ["OSINT", "TryHackMe", "Image Analysis"],
    medium: "https://medium.com/@jamahiraazafritha/missing-person-tryhackme-osint-writeup-08a0150fe123"
  }
];

const topicDescriptions = [
  { name: "All topics", id: "all" },
  { name: "SOC & Detection", id: "soc" },
  { name: "Web & API Security", id: "web-api" },
  { name: "HTB / THM Walkthroughs", id: "walkthroughs" },
  { name: "OSINT", id: "osint" },
  { name: "Networking & Recon", id: "networking" },
  { name: "Tools & Tutorials", id: "tools" }
];

let selectedTopic = "all";
const topicList = document.querySelector("#topic-list");
const cards = document.querySelector("#cards");
const search = document.querySelector("#search");
const resultCount = document.querySelector("#result-count");
const activeFilter = document.querySelector("#active-filter");
const clearFilter = document.querySelector("#clear-filter");
const emptyState = document.querySelector("#empty-state");

const normalize = (value) => value.toLocaleLowerCase().trim();
const topicCount = (topic) => topic.id === "all" ? articles.length : articles.filter((article) => article.topicId === topic.id).length;

function renderTopics() {
  topicList.innerHTML = topicDescriptions.map((topic) => {
    const count = topicCount(topic);
    return `<button class="topic-card ${selectedTopic === topic.id ? "selected" : ""}" type="button" data-topic="${topic.id}" aria-pressed="${selectedTopic === topic.id}">
      <strong><span class="topic-dot">↗</span>${topic.name}</strong>
      <small>${count} ${count === 1 ? "write-up" : "write-ups"}</small>
    </button>`;
  }).join("");
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

function renderArticles() {
  const query = normalize(search.value);
  const visible = articles.filter((article) => {
    const matchesTopic = selectedTopic === "all" || article.topicId === selectedTopic;
    const searchable = normalize([article.title, article.description, article.topic, article.platform, ...article.tags].join(" "));
    return matchesTopic && (!query || searchable.includes(query));
  }).sort((a, b) => b.date.localeCompare(a.date));

  cards.innerHTML = visible.map((article) => `<article class="writeup-card">
    <div class="card-top"><span class="card-type">${article.platform} / ${article.topic}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
    <h3>${article.title}</h3>
    <p>${article.description}</p>
    <div class="card-bottom"><div class="tags">${article.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div><a class="read-link" href="${article.medium}" target="_blank" rel="noopener noreferrer" aria-label="Read ${article.title} on Medium">Read on Medium ↗</a></div>
    <div class="card-top" style="margin-top:10px;text-transform:none"><span>${formatDate(article.date)}</span><span>${article.readTime}</span></div>
  </article>`).join("");

  resultCount.textContent = `${visible.length} ${visible.length === 1 ? "write-up" : "write-ups"}`;
  activeFilter.textContent = `${selectedTopic === "all" ? "All topics" : topicDescriptions.find((topic) => topic.id === selectedTopic)?.name}${query ? ` · Search: “${search.value.trim()}”` : ""}`;
  emptyState.hidden = visible.length !== 0;
}

function update() {
  renderTopics();
  renderArticles();
}

topicList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-topic]");
  if (!button) return;
  selectedTopic = button.dataset.topic;
  update();
  document.querySelector("#writeups").scrollIntoView({ behavior: "smooth", block: "start" });
});
search.addEventListener("input", renderArticles);
clearFilter.addEventListener("click", () => {
  selectedTopic = "all";
  search.value = "";
  update();
});
document.querySelectorAll("[data-year]").forEach((item) => item.textContent = new Date().getFullYear());
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});
update();


(() => {
  "use strict";
  const data = window.HOMEPAGE;
  if (!data) return;
  const $ = (selector) => document.querySelector(selector);
  const create = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const link = (label, href, className) => {
    const node = create("a", className, label);
    node.href = href;
    return node;
  };
  const iconPaths = {
    email: "M3 5h18v14H3z M3 5l9 8 9-8",
    scholar: "M2 9l10-6 10 6-10 6z M6 12v6c4 3 8 3 12 0v-6 M22 9v9",
    github: "M9 19c-4 1-4-2-6-2 M9 22v-4c-5 0-6-8-2-10-.5-1-.5-3 0-4 2 0 3 1 4 1h2c1 0 2-1 4-1 .5 1 .5 3 0 4 4 2 3 10-2 10v4",
    cv: "M6 2h8l4 4v16H6z M14 2v5h4 M9 11h6 M9 15h6 M9 19h4"
  };
  function icon(type) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "link-icon");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    const path = document.createElementNS(svg.namespaceURI, "path");
    path.setAttribute("d", iconPaths[type]);
    svg.append(path);
    return svg;
  }

  $("#profile-name").textContent = data.name;
  $("#profile-role").textContent = data.role;
  $("#profile-affiliation").textContent = data.affiliation;
  $("#profile-affiliation").href = data.affiliationUrl;
  document.title = `${data.name} | ${data.affiliation}`;
  $("meta[property='og:title']").content = document.title;
  const profileLinks = [
    ["email", data.email, data.email ? `mailto:${data.email}` : null],
    ["scholar", "Google Scholar", data.scholar],
    ["github", "GitHub", data.github],
    ["cv", "Curriculum vitae", data.cv]
  ];
  for (const [type, text, href] of profileLinks) {
    if (!href) continue;
    const item = link(text, href, `${type}-link`);
    item.prepend(icon(type));
    $("#profile-links").append(item);
  }
  $("#biography").replaceChildren(...data.biography.map((segments) => {
    const paragraph = create("p");
    for (const segment of segments) {
      paragraph.append(segment.href ? link(segment.text, segment.href) :
        segment.strong ? create("strong", "", segment.text) : document.createTextNode(segment.text));
    }
    return paragraph;
  }));
  $("#research-topics").replaceChildren(...data.topics.map((topic) => create("span", "", topic)));
  const papersById = new Map(data.publications.map((paper) => [paper.id, paper]));
  for (const news of data.news) {
    const item = create("li");
    const date = create("time", "", news.label);
    date.dateTime = news.date;
    const text = create("p");
    if (papersById.has(news.paper)) text.append(link(news.text, papersById.get(news.paper).paper));
    else text.textContent = news.text;
    item.append(date, text);
    $("#news-list").append(item);
  }

  function renderPaper(paper) {
    const article = create("article", "publication");
    article.id = `paper-${paper.id}`;
    const figure = create("figure", "paper-figure");
    const figureLink = link("", paper.image);
    figureLink.setAttribute("aria-label", `View full-size figure for ${paper.id === "decert" ? "DeCert" : paper.id.toUpperCase()}`);
    figureLink.target = "_blank";
    figureLink.rel = "noopener";
    const image = create("img");
    image.src = paper.image;
    image.alt = paper.imageAlt;
    image.loading = "lazy";
    image.width = 300;
    image.height = 180;
    figureLink.append(image);
    figure.append(figureLink, create("figcaption", "", paper.id === "decert" ? "DeCert" : paper.id.toUpperCase()));
    const body = create("div", "paper-body");
    const title = create("h3");
    title.append(link(paper.title, paper.paper));
    const authors = create("p", "authors");
    paper.authors.forEach((author, index) => {
      if (index) authors.append(document.createTextNode(", "));
      authors.append(author === data.name ? create("strong", "", author) : document.createTextNode(author));
    });
    const venue = create("p", "paper-venue", paper.venue);
    venue.append(create("span", "paper-year", String(paper.year)));
    const links = create("div", "paper-links");
    for (const [label, href] of [["Paper", paper.paper], ["PDF", paper.pdf], ["Code", paper.code]]) {
      if (href) links.append(link(label, href));
    }
    body.append(title, authors, venue, create("p", "paper-summary", paper.summary), links);
    if (paper.note) body.append(create("p", "paper-note", paper.note));
    article.append(figure, body);
    return article;
  }
  function renderPapers(filter) {
    const papers = data.publications.filter((paper) => filter === "All" || paper.topic === filter);
    $("#publication-list").replaceChildren(...papers.map(renderPaper));
    $("#publication-status").textContent = `${papers.length} publication${papers.length === 1 ? "" : "s"} shown${filter === "All" ? "." : ` in ${filter.toLowerCase()}.`}`;
    document.querySelectorAll(".filter-button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
  }
  for (const filter of data.filters) {
    const button = create("button", "filter-button", filter);
    button.type = "button";
    button.dataset.filter = filter;
    button.setAttribute("aria-controls", "publication-list");
    button.addEventListener("click", () => renderPapers(filter));
    $("#publication-filters").append(button);
  }
  renderPapers("All");
  $("#show-figures").addEventListener("change", (event) => $("#publication-list").classList.toggle("without-figures", !event.target.checked));

  for (const entry of data.education) {
    const item = create("div", "education-item");
    item.append(create("h3", "", entry.institution));
    if (entry.date) item.append(create("span", "education-date", entry.date));
    item.append(create("p", "", entry.degree));
    if (entry.detail) {
      const detail = create("p");
      detail.append(entry.url ? link(entry.detail, entry.url) : document.createTextNode(entry.detail));
      item.append(detail);
    }
    $("#education-list").append(item);
  }
  $("#copyright").textContent = `© ${new Date().getFullYear()} ${data.name}`;
  $(".footer-date").textContent = `Updated ${data.updated}`;

  const navLinks = Array.from(document.querySelectorAll(".navigation a"));
  const sections = Array.from(document.querySelectorAll("main > section"));
  let scrollScheduled = false;
  function updateNavigation() {
    let current = sections[0].id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 180) current = section.id;
    }
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1].id;
    navLinks.forEach((item) => {
      if (item.hash === `#${current}`) item.setAttribute("aria-current", "location");
      else item.removeAttribute("aria-current");
    });
    scrollScheduled = false;
  }
  window.addEventListener("scroll", () => {
    if (!scrollScheduled) {
      scrollScheduled = true;
      window.requestAnimationFrame(updateNavigation);
    }
  }, { passive: true });
  window.addEventListener("resize", updateNavigation);
  updateNavigation();
})();

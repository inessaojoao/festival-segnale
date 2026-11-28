const NEWS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vR-S0Dj0E1k60z7GRdnCy3XWgV9hCkePwDAdNnjKCI6J2U5qdqg8-Q2rBCs7iE2TqZXSBKExnJC8vva/pub?gid=1888209346&single=true&output=csv";

const newsStatus = document.querySelector("#news-status");
const newsList = document.querySelector("#news-list");

async function loadNews() {
  try {
    const response = await fetch(NEWS_CSV_URL);
    if (!response.ok) throw new Error("Could not load news CSV.");

    const csvText = await response.text();
    const result = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false
    });

    if (result.errors.length) throw new Error("Could not read news CSV.");

    const items = result.data.slice(0, 5);
    if (!items.length) throw new Error("The news CSV has no news rows.");

    for (const item of items) {
      const row = document.createElement("li");
      const link = document.createElement("a");
      const date = new Date(item.data);

      if (!item.titolo || !item.link || Number.isNaN(date.getTime())) continue;

      link.href = item.link;
      link.textContent = item.titolo;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      row.append(
        document.createTextNode(
          `${new Intl.DateTimeFormat("it-IT", {
            day: "numeric",
            month: "long",
            year: "numeric"
          }).format(date)} — `
        ),
        link
      );

      newsList.appendChild(row);
    }

    if (!newsList.children.length) throw new Error("No valid news rows.");
    newsStatus.textContent = "";
  } catch (error) {
    newsStatus.textContent = "Non è stato possibile caricare le notizie.";
    console.error(error);
  }
}

loadNews();


// iife (so we can use await)
(async () => {

    const h1 = document.querySelector("h1")
    const p = document.querySelector("p")

    const response = await fetch("https://swapi.dev/api/films/1")
    const { title, opening_crawl } = await response.json()
    h1.textContent = title
    p.textContent = opening_crawl


}) ()

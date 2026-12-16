const searchInput = document.getElementById("authorSearch");
const suggestions = document.getElementById("authorSuggestions");

searchInput.addEventListener("input", async () => {
    const search = searchInput.value;

    const response = await fetch(
        `/authors?search=${encodeURIComponent(search)}`
    );

    const authors = await response.json();

    suggestions.innerHTML = "";

    authors.forEach(author => {
        const option = document.createElement("option");
        option.value = author;
        suggestions.appendChild(option);
    });
});
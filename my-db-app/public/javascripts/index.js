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

const quotes = document.querySelectorAll('.likes-container');

quotes.forEach(quote => {
    const pin = quote.querySelector('.likes-container img');
    let isLiked = false;
    quote.addEventListener('mouseenter', () => {
        if (!isLiked) {
            pin.src = '/images/blackpin.png';
        }
    });

    quote.addEventListener('mouseleave', () => {
        if (!isLiked) {
            pin.src = '/images/whitepin.png';
        }
    });

    quote.addEventListener('click', () => {
        isLiked = !isLiked;

        if (isLiked) {
            pin.src = '/images/blackpin.png';
        } else {
            pin.src = '/images/whitepin.png';
        }
    });
});
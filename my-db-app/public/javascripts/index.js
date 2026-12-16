const searchInput = document.getElementById("authorSearch");
const suggestions = document.getElementById("authorSuggestions");

//this fills in the auto fill for searching up authors 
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

//this is the behavior when you like something
const quotes = document.querySelectorAll('.quote-container');

quotes.forEach(quote => {
    const pin = quote.querySelector('.likes-container img');
    let isLiked = false;
    let heart = quote.querySelector('.heart');
    let dot = quote.querySelector('.dot');
    pin.addEventListener('mouseenter', () => {
        if (!isLiked) {
            pin.src = '/images/blackpin.png';
        }
    });

    pin.addEventListener('mouseleave', () => {
        if (!isLiked) {
            pin.src = '/images/whitepin.png';
        }
    });

    pin.addEventListener('click', async () => {
        isLiked = !isLiked;

        if (isLiked) {
            pin.src = '/images/blackpin.png';
            const id = quote.dataset.id;
            const response = await fetch(`/like/${id}`, {
                method: 'POST'
            });
            const data = await response.json();
            
            heart.style.visibility = 'visible';
            heart.classList.remove('pressed');
            // Forces the browser to restart the animation
            void heart.offsetWidth;
            heart.classList.add('pressed');


            quote.querySelector('.num-likes').textContent = data.likes;

        } else {
            pin.src = '/images/whitepin.png';
            const id = quote.dataset.id;
            const response = await fetch(`/unlike/${id}`, {
                method: 'POST'
            });
            const data = await response.json();
            dot.style.visibility = "visible";
            heart.classList.remove('unpressed');
            void heart.offsetWidth;
            heart.classList.add('unpressed');

            heart.addEventListener('animationend', () => {
                heart.style.visibility = 'hidden';
                heart.classList.remove('unpressed');
            }, { once: true });

            quote.querySelector('.num-likes').textContent = data.likes;

        }

    });
});
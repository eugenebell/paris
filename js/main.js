const pages = {
    food: {
        title: "Parisian Cuisine",
        content: "Paris is world-renowned for its culinary arts. From the classic bistros serving Coq au Vin to the modern patisseries of the 1st arrondissement, the city offers an unparalleled dining experience. Don't forget to try a fresh baguette and a macaron from Ladurée."
    },
    sights: {
        title: "Must-See Sights",
        content: "The Eiffel Tower is the symbol of the city, but there is so much more. Visit the Notre Dame Cathedral, the Sacré-Cœur Basilica overlooking the city from Montmartre, and take a leisurely stroll along the Seine river."
    },
    history: {
        title: "The History of Paris",
        content: "From its origins as a Celtic settlement called Lutetia to the grandeur of the Napoleonic era and the Haussmann renovation of the 19th century, Paris has shaped European history and architecture."
    },
    culture: {
        title: "Arts & Culture",
        content: "Parisian culture is a blend of high art and bohemian spirit. The Louvre houses the Mona Lisa, while the streets of Le Marais are filled with contemporary galleries and vintage boutiques."
    },
    transport: {
        title: "Getting Around",
        content: "The Paris Métro is one of the most efficient ways to navigate the city. For a more scenic experience, renting a bike via Vélib' or walking through the historic neighborhoods is highly recommended."
    }
};

function generatePage(pageId) {
    const data = pages[pageId];
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${data.title} - Paris</title>
        <link rel="stylesheet" href="../css/style.css">
    </head>
    <body>
        <header>
            <nav class="nav-container">
                <a href="../index.html" class="logo">🗼 Paris</a>
                <ul class="nav-links">
                    <li><a href="../index.html">Home</a></li>
                    <li><a href="food.html">Food</a></li>
                    <li><a href="sights.html">Sights</a></li>
                    <li><a href="pages/history.html">History</a></li>
                    <li><a href="pages/culture.html">Culture</a></li>
                    <li><a href="pages/transport.html">Transport</a></li>
                </ul>
            </nav>
        </header>
        <main class="container">
            <h1>${data.title}</h1>
            <p style="font-size: 1.2rem; line-height: 1.8;">${data.content}</p>
            <a href="../index.html" class="btn-primary" style="margin-top: 2rem; display: inline-block;">Back to Home</a>
        </main>
        <footer>
            <p>&copy; 2026 Project Paris. Built by Harry.</p>
        </footer>
    </body>
    </html>`;
}

// Since I am a tool, I will use this logic to write the files in the next step.

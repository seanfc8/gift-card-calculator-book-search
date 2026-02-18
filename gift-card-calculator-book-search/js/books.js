document.addEventListener("DOMContentLoaded", () => {
// DOM Elements.
// collects form, input, status message, and results section.
    const form = document.getElementById("bookSearchForm");
    const searchInput = document.getElementById("searchInput");
    const statusMessage = document.getElementById("statusMessage");
    const resultsSection = document.getElementById("resultsSection");

    // Base URL for OpenLibrary search API
    let base_url = "https://openlibrary.org/search.json?q=";

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        
        // clears previous results, and displays a loading message.
        let query = searchInput.value.trim();
        resultsSection.innerHTML = "";

        statusMessage.textContent = "Searching, please be patient...";
        
        // Constructs the full API URL with the search query, limited by 10 results. 
        let url_query = base_url + encodeURIComponent(query) + "&limit=10";
        
        // API REQUEST
        fetch(url_query)
            .then(response => response.json())
            .then(data => {
                
                // clears loading message.
                statusMessage.textContent = "";

                //No results from the search API 
                if (data.docs.length === 0) {
                    statusMessage.textContent = "No results found.";
                    return;
                }

                // Sort results based on choice.
                let sortChoice = document.getElementById("sortFilter").value;

                data.docs.sort((a, b) => {

                    let titleA = a.title ? a.title.toLowerCase() : "";
                    let titleB = b.title ? b.title.toLowerCase() : "";

                    switch (sortChoice) {
                        case "az":
                            return titleA.localeCompare(titleB);

                        case "za":
                            return titleB.localeCompare(titleA);

                        case "newest":
                            // newest based on publication year 
                            if (!a.first_publish_year && !b.first_publish_year) return 0;
                            if (!a.first_publish_year) return 1;
                            if (!b.first_publish_year) return -1;
                            return b.first_publish_year - a.first_publish_year;

                        case "oldest":
                            // oldest based on publication year.
                            if (!a.first_publish_year && !b.first_publish_year) return 0;
                            if (!a.first_publish_year) return 1;
                            if (!b.first_publish_year) return -1;
                            return a.first_publish_year - b.first_publish_year;

                        default:
                            return 0;
                    }
                });

                // Loop through the results, and apply filters.
                data.docs.forEach(book => {

                    // Filter by Cover
                    if (document.getElementById("coverFilter").checked && !book.cover_i) {
                        return;
                    }

                    // Filter by year 
                    let chosenYear = document.getElementById("yearFilter").value;

                    if (chosenYear) {
                        let year = book.first_publish_year;

                        if (!year) return;

                        // Check if year fits within range
                        switch (chosenYear) {
                            case "before1900":
                                if (year >= 1900) return;
                                break;

                            case "1900-1920":
                                if (year < 1900 || year > 1920) return;
                                break;

                            case "1920-1940":
                                if (year < 1920 || year > 1940) return;
                                break;

                            case "1940-1960":
                                if (year < 1940 || year > 1960) return;
                                break;

                            case "1960-1980":
                                if (year < 1960 || year > 1980) return;
                                break;

                            case "1980-2000":
                                if (year < 1980 || year > 2000) return;
                                break;

                            case "2000-2020":
                                if (year < 2000 || year > 2020) return;
                                break;

                            case "2020-present":
                                if (year < 2020) return;
                                break;
                        }
                    }

                    // Build card
                    let bookDiv = document.createElement("div");
                    bookDiv.classList.add("book-card");

                    // cover image 
                    let imgElement = document.createElement("img");
                    imgElement.classList.add("book-image");

                    // use OpenLibrary cover image, if possible. If not, use local placeholder.
                    if (book.cover_i) {
                        imgElement.src = "https://covers.openlibrary.org/b/id/" + book.cover_i + "-M.jpg";
                        imgElement.alt = "Book cover for " + book.title;
                    } else {
                        imgElement.src = "images/noImage.jpg";
                        imgElement.alt = "No cover image available";
                    }

                    // Book info section.
                    let infoDiv = document.createElement("div");
                    infoDiv.classList.add("book-info");

                    // expandable details section.
                    let detailsDiv = document.createElement("div");
                    detailsDiv.classList.add("details");

                   // clicking expands this section, providing additional detail.  
                    let titleElement = document.createElement("h3");
                    titleElement.textContent = book.title;

                    titleElement.addEventListener("click", () => {
                        detailsDiv.classList.toggle("visible");
                    });


                    // publication year and author information.
                    let yearElement = document.createElement("p");
                    yearElement.textContent = book.first_publish_year
                        ? "First Published: " + book.first_publish_year
                        : "First Published: Unknown";

                    let authorElement = document.createElement("p");
                    authorElement.textContent = book.author_name
                        ? "Author: " + book.author_name.join(", ")
                        : "Author: Unknown";

                    console.log("RAW AUTHOR:", book.author_name); // test line

                    // Link to OpenLibrary's page for the book. 
                    let linkElement = document.createElement("a");
                    linkElement.href = "https://openlibrary.org" + book.key;
                    linkElement.target = "_blank";
                    linkElement.textContent = "View on OpenLibrary";

                    // Append elements
                    detailsDiv.appendChild(yearElement);
                    detailsDiv.appendChild(authorElement);
                    detailsDiv.appendChild(linkElement);

                    infoDiv.appendChild(titleElement);
                    infoDiv.appendChild(detailsDiv);

                    bookDiv.appendChild(imgElement);
                    bookDiv.appendChild(infoDiv);

                    resultsSection.appendChild(bookDiv);
                });

            })
            // Handle potential errors.
            .catch(error => {
                statusMessage.textContent = "Something went wrong.";
                console.error(error);
            });

    });

});

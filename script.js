
// ========================================
// StudentResourceHub - JavaScript
// ========================================

// Sample study resources
const resources = [
    {
        title: "Introduction to Programming Notes",
        category: "Lecture Notes",
        subject: "Computer Science",
        description: "Basic programming concepts and fundamentals."
    },
    {
        title: "Database Management Notes",
        category: "Lecture Notes",
        subject: "Database",
        description: "SQL, database concepts and normalization."
    },
    {
        title: "Data Structures Notes",
        category: "Lecture Notes",
        subject: "Computer Science",
        description: "Arrays, linked lists, stacks and queues."
    },
    {
        title: "Programming Past Papers",
        category: "Past Papers",
        subject: "Programming",
        description: "Previous university programming exam papers."
    },
    {
        title: "Mathematics Past Papers",
        category: "Past Papers",
        subject: "Mathematics",
        description: "Previous mathematics examination papers."
    },
    {
        title: "Operating Systems Study Material",
        category: "Study Materials",
        subject: "Computer Science",
        description: "Operating systems concepts and study guide."
    }
];

// Search resources
function searchResources() {

    const searchInput = document.getElementById("searchInput");

    const query = searchInput.value.trim().toLowerCase();

    if (query === "") {
        alert("Please enter a resource name or subject!");
        return;
    }

    const results = resources.filter(resource =>
        resource.title.toLowerCase().includes(query) ||
        resource.category.toLowerCase().includes(query) ||
        resource.subject.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query)
    );

    displayResults(results);

}

// Display search results
function displayResults(results) {

    let resultSection = document.getElementById("searchResults");

    if (!resultSection) {

        resultSection = document.createElement("section");

        resultSection.id = "searchResults";

        resultSection.className = "resources";

        document.querySelector(".hero").after(resultSection);

    }

    resultSection.innerHTML = "";

    const heading = document.createElement("h2");

    heading.textContent = "Search Results";

    resultSection.appendChild(heading);

    if (results.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No resources found. Try another keyword.";

        resultSection.appendChild(message);

        return;

    }

    const container = document.createElement("div");

    container.className = "resource-container";

    results.forEach(resource => {

        const card = document.createElement("div");

        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = resource.title;

        const category = document.createElement("p");
        category.textContent = "Category: " + resource.category;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + resource.subject;

        const description = document.createElement("p");
        description.textContent = resource.description;

        card.appendChild(title);
        card.appendChild(category);
        card.appendChild(subject);
        card.appendChild(description);

        container.appendChild(card);

    });

    resultSection.appendChild(container);

    resultSection.scrollIntoView({
        behavior: "smooth"
    });

}

// Search when Enter key is pressed
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {

        searchInput.addEventListener("keypress", function(event) {

            if (event.key === "Enter") {
                searchResources();
            }

        });

    }

});

console.log("StudentResourceHub loaded successfully!");

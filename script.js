async function searchCollege() {
    const query = document.getElementById('searchBox').value;
    const resultsDiv = document.getElementById('results');

    if (!query) {
        alert("Please type something to search!");
        return;
    }

    resultsDiv.innerHTML = '<div class="text-center"><h4>Searching...</h4></div>';

    try {
        // Backend API Call
        const response = await fetch(`http://localhost:3000/api/search?query=${query}`);
        const data = await response.json();

        resultsDiv.innerHTML = ""; // Clear screen

        if (data.length === 0) {
            resultsDiv.innerHTML = '<div class="alert alert-warning text-center">No colleges found matching your search.</div>';
            return;
        }

        // Loop through data and create cards
        data.forEach(college => {
            const card = `
                <div class="col-md-4 mb-4">
                    <div class="card h-100 p-3">
                        <div class="card-body">
                            <h5 class="card-title text-danger">${college.name}</h5>
                             <h6 class="card-subtitle mb-2 text-muted">${college.city}</h6>
                             <p class="card-text"><strong>Course:</strong> ${college.courses}</p>
                             <p class="card-text"><strong>Contact:</strong> ${college.contact}</p>
                             <button onclick="alert('Contacting ${college.name}...\\nCity: ${college.city}\\nContact: ${college.contact}')" class="btn btn-outline-primary btn-sm w-100">View Details</button>                        </div>
                    </div>
                </div>
            `;
            resultsDiv.innerHTML += card;
        });
    } catch (error) {
        resultsDiv.innerHTML = '<div class="alert alert-danger">Error: Could not connect to server.</div>';
        console.error("Fetch error:", error);
    }
}
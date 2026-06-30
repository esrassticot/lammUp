 const locationInput = document.getElementById('location-input');
        const locationDropdown = document.getElementById('location-dropdown');
        const suggestionItems = document.querySelectorAll('.suggestion-item');

        // Show the suggestions menu when clicking inside the input box
        locationInput.addEventListener('focus', () => {
            locationDropdown.style.display = 'block';
        });

        // Fill input field and hide dropdown when a city option is chosen
        suggestionItems.forEach(item => {
            item.addEventListener('click', (e) => {
                // Strip out the emoji to only save the plain text name
                locationInput.value = e.target.innerText.replace('📍 ', '');
                locationDropdown.style.display = 'none';
            });
        });

        // Hide the dropdown menu if user clicks outside of the search box entirely
        document.addEventListener('click', (e) => {
            if (!locationInput.contains(e.target) && !locationDropdown.contains(e.target)) {
                locationDropdown.style.display = 'none';
            }
        });
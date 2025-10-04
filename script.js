document.addEventListener('DOMContentLoaded', () => {
    // --- Interaction 1: Navigation Toggle for Mobile ---
    const navToggle = document.querySelector('.nav-toggle');
    const primaryNav = document.getElementById('primary-navigation');

    if (navToggle && primaryNav) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            primaryNav.setAttribute('aria-expanded', !isExpanded); // Use aria-expanded on nav too
        });

        // Close nav when a link is clicked (for smooth scroll)
        primaryNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.setAttribute('aria-expanded', 'false');
                primaryNav.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // --- Data Loading & Interaction 2: Event Search/Filter ---
    const eventList = document.querySelector('.event-list');
    const eventSearchInput = document.getElementById('event-search');
    const resetEventFilterButton = document.getElementById('reset-event-filter');
    let allEvents = []; // To store the original fetched data

    const fetchEvents = async () => {
        try {
            const response = await fetch('events.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            allEvents = await response.json();
            renderEvents(allEvents); // Initial render
        } catch (error) {
            console.error('Failed to load events:', error);
            if (eventList) {
                eventList.innerHTML = '<p class="error-message">Failed to load events. Please try again later.</p>';
            }
        }
    };

    const renderEvents = (eventsToRender) => {
        if (!eventList) return;

        eventList.innerHTML = ''; // Clear previous events

        if (eventsToRender.length === 0) {
            eventList.innerHTML = '<p class="no-results">No events found matching your criteria.</p>';
            return;
        }

        eventsToRender.forEach(event => {
            const eventCard = document.createElement('article');
            eventCard.className = 'card event-card';
            eventCard.innerHTML = `
                <h4 class="event-title">${event.title}</h4>
                <p class="event-date">${new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p class="event-description">${event.description}</p>
                <a href="${event.link || '#'}" class="button link" ${event.link ? '' : 'aria-disabled="true"'} target="_blank" rel="noopener noreferrer">
                    ${event.link ? 'View Details' : 'Details Soon'}
                </a>
            `;
            eventList.appendChild(eventCard);
        });
    };

    const filterEvents = () => {
        const searchTerm = eventSearchInput.value.toLowerCase();
        const filtered = allEvents.filter(event =>
            event.title.toLowerCase().includes(searchTerm) ||
            event.description.toLowerCase().includes(searchTerm) ||
            new Date(event.date).toLocaleDateString('en-US').toLowerCase().includes(searchTerm)
        );
        renderEvents(filtered);
    };

    if (eventSearchInput && eventList) {
        eventSearchInput.addEventListener('input', filterEvents);
        resetEventFilterButton.addEventListener('click', () => {
            eventSearchInput.value = ''; // Clear input
            renderEvents(allEvents); // Show all events again
        });
        fetchEvents(); // Load events on page load
    }
});
function getEvents() {
  return JSON.parse(localStorage.getItem("events")) || [];
}

function saveEvents(events) {
  localStorage.setItem("events", JSON.stringify(events));
}

function addEvent() {
  const name = document.getElementById("eventName").value;
  const date = document.getElementById("eventDate").value;
  const desc = document.getElementById("eventDesc").value;

  if (!name || !date || !desc) {
    alert("Fill all fields.");
    return;
  }

  const events = getEvents();
  events.push({ name, date, description: desc });
  saveEvents(events);
  window.location.reload();
}

function renderEvents() {
  const events = getEvents();
  const container = document.getElementById("eventList");
  const today = new Date().toISOString().split("T")[0];

  events.forEach((event, index) => {
    if (event.date >= today) {
      const div = document.createElement("div");
      div.className = "event-item";
      div.innerHTML = `
        <strong>${event.name}</strong><br>
        Date: ${event.date}<br>
        ${event.description}
      `;
      div.onclick = () => {
        localStorage.setItem("currentEvent", index);
        window.location.href = "event-details.html";
      };
      container.appendChild(div);
    }
  });
}

function showEventDetails() {
  const events = getEvents();
  const index = localStorage.getItem("currentEvent");
  const event = events[index];

  if (event) {
    document.getElementById("eventDetails").innerHTML = `
      <strong>${event.name}</strong><br>
      Date: ${event.date}<br>
      ${event.description}
    `;
  }
}

function updateEvent() {
  const index = localStorage.getItem("currentEvent");
  const events = getEvents();

  const name = document.getElementById("updateName").value;
  const date = document.getElementById("updateDate").value;
  const desc = document.getElementById("updateDesc").value;

  if (!name || !date || !desc) {
    alert("Please fill all update fields.");
    return;
  }

  events[index] = { name, date, description: desc };
  saveEvents(events);
  alert("Event Updated!");
  window.location.href = "add-event.html";
}

function deleteEvent() {
  const index = localStorage.getItem("currentEvent");
  const events = getEvents();
  events.splice(index, 1);
  saveEvents(events);
  alert("Event Deleted!");
  window.location.href = "add-event.html";
}

// Auto-run render on Add Event Page
if (document.getElementById("eventList")) renderEvents();
if (document.getElementById("eventDetails")) showEventDetails();

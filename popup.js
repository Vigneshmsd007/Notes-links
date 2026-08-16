function loadNotes() {
  chrome.storage.local.get(["notes"], (data) => {
    let notes = data.notes || [];
    let container = document.getElementById("notes");
    container.innerHTML = "";

    notes.forEach((item, index) => {
      container.innerHTML += `
        <div class="item">
          <b>${item.title}</b><br>
          <a href="${item.url}" target="_blank">${item.url}</a><br>
          <small><i>${item.date}</i></small><br>
          <button onclick="deleteNote(${index})">Delete</button>
        </div>
      `;
    });
  });
}

document.getElementById("saveBtn").addEventListener("click", () => {
  let title = document.getElementById("title").value;
  let url = document.getElementById("url").value;

  let currentDate = new Date();
  let formatted = currentDate.toLocaleString(); // Example: 08/11/2025, 10:30 PM

  chrome.storage.local.get(["notes"], (data) => {
    let notes = data.notes || [];
    notes.push({ title, url, date: formatted });
    chrome.storage.local.set({ notes }, loadNotes);
  });

  document.getElementById("title").value = "";
  document.getElementById("url").value = "";
});

function deleteNote(index) {
  chrome.storage.local.get(["notes"], (data) => {
    let notes = data.notes || [];
    notes.splice(index, 1);
    chrome.storage.local.set({ notes }, loadNotes);
  });
}

loadNotes();

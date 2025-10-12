// Given dummy data
const notesData = [
  {
    id: 'notes-jT-jjsyz61J8XKiI',
    title: 'Welcome to Notes, Dimas!',
    body: 'Welcome to Notes! This is your first note. You can archive it, delete it, or create new ones.',
    createdAt: '2022-07-28T10:03:12.594Z',
    archived: false,
  },
  {
    id: 'notes-aB-cdefg12345',
    title: 'Meeting Agenda',
    body: 'Discuss project updates and assign tasks for the upcoming week.',
    createdAt: '2022-08-05T15:30:00.000Z',
    archived: false,
  },
  {
    id: 'notes-XyZ-789012345',
    title: 'Shopping List',
    body: 'Milk, eggs, bread, fruits, and vegetables.',
    createdAt: '2022-08-10T08:45:23.120Z',
    archived: false,
  },
  {
    id: 'notes-1a-2b3c4d5e6f',
    title: 'Personal Goals',
    body: 'Read two books per month, exercise three times a week, learn a new language.',
    createdAt: '2022-08-15T18:12:55.789Z',
    archived: false,
  },
  {
    id: 'notes-LMN-456789',
    title: 'Recipe: Spaghetti Bolognese',
    body: 'Ingredients: ground beef, tomatoes, onions, garlic, pasta. Steps:...',
    createdAt: '2022-08-20T12:30:40.200Z',
    archived: false,
  },
  {
    id: 'notes-QwErTyUiOp',
    title: 'Workout Routine',
    body: 'Monday: Cardio, Tuesday: Upper body, Wednesday: Rest, Thursday: Lower body, Friday: Cardio.',
    createdAt: '2022-08-25T09:15:17.890Z',
    archived: false,
  },
  {
    id: 'notes-abcdef-987654',
    title: 'Book Recommendations',
    body: "1. 'The Alchemist' by Paulo Coelho\n2. '1984' by George Orwell\n3. 'To Kill a Mockingbird' by Harper Lee",
    createdAt: '2022-09-01T14:20:05.321Z',
    archived: false,
  },
  {
    id: 'notes-zyxwv-54321',
    title: 'Daily Reflections',
    body: 'Write down three positive things that happened today and one thing to improve tomorrow.',
    createdAt: '2022-09-07T20:40:30.150Z',
    archived: false,
  },
  {
    id: 'notes-poiuyt-987654',
    title: 'Travel Bucket List',
    body: '1. Paris, France\n2. Kyoto, Japan\n3. Santorini, Greece\n4. New York City, USA',
    createdAt: '2022-09-15T11:55:44.678Z',
    archived: false,
  },
  {
    id: 'notes-asdfgh-123456',
    title: 'Coding Projects',
    body: '1. Build a personal website\n2. Create a mobile app\n3. Contribute to an open-source project',
    createdAt: '2022-09-20T17:10:12.987Z',
    archived: false,
  },
  {
    id: 'notes-5678-abcd-efgh',
    title: 'Project Deadline',
    body: 'Complete project tasks by the deadline on October 1st.',
    createdAt: '2022-09-28T14:00:00.000Z',
    archived: false,
  },
  {
    id: 'notes-9876-wxyz-1234',
    title: 'Health Checkup',
    body: 'Schedule a routine health checkup with the doctor.',
    createdAt: '2022-10-05T09:30:45.600Z',
    archived: false,
  },
  {
    id: 'notes-qwerty-8765-4321',
    title: 'Financial Goals',
    body: '1. Create a monthly budget\n2. Save 20% of income\n3. Invest in a retirement fund.',
    createdAt: '2022-10-12T12:15:30.890Z',
    archived: false,
  },
  {
    id: 'notes-98765-54321-12345',
    title: 'Holiday Plans',
    body: 'Research and plan for the upcoming holiday destination.',
    createdAt: '2022-10-20T16:45:00.000Z',
    archived: false,
  },
  {
    id: 'notes-1234-abcd-5678',
    title: 'Language Learning',
    body: 'Practice Spanish vocabulary for 30 minutes every day.',
    createdAt: '2022-10-28T08:00:20.120Z',
    archived: false,
  },
];

// Local storage
function getNotes() {
  const stored = localStorage.getItem('notes');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('notes', JSON.stringify(notesData));
  return notesData;
}

function saveNotes(notes) {
  localStorage.setItem('notes', JSON.stringify(notes));
}

// Header
class AppHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<h1>NOTES APP</h1>`;
  }
}
customElements.define('app-header', AppHeader);

// Form
class NoteForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <h2>Add Notes</h2>
      <form id="noteForm">
        <input type="text" id="noteTitle" placeholder="Note's Title" required minlength="3">
        <textarea id="noteBody" placeholder="Fill the notes here..." required minlength="5"></textarea>
        <button type="submit">Add</button>
      </form>
      <p id="validationMsg" style="color:red; display:none;">Title min 3 chars, body min 5 chars.</p>
    `;

    const form = this.querySelector('#noteForm');
    const titleInput = this.querySelector('#noteTitle');
    const bodyInput = this.querySelector('#noteBody');
    const msg = this.querySelector('#validationMsg');

    // Realtime validation
    [titleInput, bodyInput].forEach(input => {
      input.addEventListener('input', () => {
        msg.style.display = (titleInput.value.length < 3 || bodyInput.value.length < 5)
          ? 'block' : 'none';
      });
    });

    // Event Submit
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (titleInput.value.length < 3 || bodyInput.value.length < 5) {
        msg.style.display = 'block';
        return;
      }

      const newNote = {
        id: `notes-${Date.now()}`,
        title: titleInput.value.trim(),
        body: bodyInput.value.trim(),
        createdAt: new Date().toISOString(),
        archived: false,
      };

      const notes = getNotes();
      notes.unshift(newNote);
      saveNotes(notes);

      // Reset form
      form.reset();
      msg.style.display = 'none';
      document.querySelector('notes-list').render();
    });
  }
}
customElements.define('note-form', NoteForm);

// Note items
class NoteItem extends HTMLElement {
  static get observedAttributes() {
    return ['archived'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render(); // reaktif jika atribut archived berubah
  }

  render() {
    const id = this.getAttribute('id');
    const title = this.getAttribute('title');
    const body = this.getAttribute('body');
    const createdAt = this.getAttribute('createdAt');
    const archived = this.getAttribute('archived') === 'true';

    this.innerHTML = `
      <div class="note-title">${title}</div>
      <div class="note-body">${body}</div>
      <div class="note-date">${new Date(createdAt).toLocaleString()}</div>
      <div class="note-buttons">
        <button class="archive">${archived ? 'Unarchive' : 'Archive'}</button>
        <button class="delete">Delete</button>
      </div>
    `;

    this.querySelector('.delete').addEventListener('click', () => this.deleteNote(id));
    this.querySelector('.archive').addEventListener('click', () => this.toggleArchive(id));
  }

  deleteNote(id) {
    const notes = getNotes().filter(note => note.id !== id);
    saveNotes(notes);
    document.querySelector('notes-list').render();
  }

  toggleArchive(id) {
    const notes = getNotes().map(note => {
      if (note.id === id) note.archived = !note.archived;
      return note;
    });
    saveNotes(notes);
    document.querySelector('notes-list').render();
  }
}
customElements.define('note-item', NoteItem);

// Note lists
class NotesList extends HTMLElement {
  connectedCallback() {
    if (!localStorage.getItem('notes')) saveNotes(notesData);
    this.render();
  }

  render() {
    const notes = getNotes();
    const activeNotes = notes.filter(n => !n.archived);
    const archivedNotes = notes.filter(n => n.archived);

    this.innerHTML = `
      <section>
        <h2>Active Notes</h2>
        <div id="activeNotes" class="grid-container"></div>
      </section>
      <section>
        <h2>Archived Notes</h2>
        <div id="archivedNotes" class="grid-container"></div>
      </section>
    `;

    const activeContainer = this.querySelector('#activeNotes');
    const archivedContainer = this.querySelector('#archivedNotes');

    activeNotes.forEach(note => {
      const el = document.createElement('note-item');
      el.setAttribute('id', note.id);
      el.setAttribute('title', note.title);
      el.setAttribute('body', note.body);
      el.setAttribute('createdAt', note.createdAt);
      el.setAttribute('archived', note.archived);
      activeContainer.appendChild(el);
    });

    archivedNotes.forEach(note => {
      const el = document.createElement('note-item');
      el.setAttribute('id', note.id);
      el.setAttribute('title', note.title);
      el.setAttribute('body', note.body);
      el.setAttribute('createdAt', note.createdAt);
      el.setAttribute('archived', note.archived);
      archivedContainer.appendChild(el);
    });
  }
}
customElements.define('notes-list', NotesList);

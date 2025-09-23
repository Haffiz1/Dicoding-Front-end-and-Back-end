const STORAGE_KEY = 'BOOKSHELF_APPS';

function isStorageExist() {
  if (typeof (Storage) === 'undefined') {
    alert('Browser kamu tidak mendukung local storage');
    return false;
  }
  return true;
}

function addBook() {
  const title = document.getElementById('bookFormTitle').value;
  const author = document.getElementById('bookFormAuthor').value;
  const year = parseInt(document.getElementById('bookFormYear').value);
  const isComplete = document.getElementById('bookFormIsComplete').checked;
  const newBook = {
    id: +new Date(),
    title: title,
    author: author,
    year: year,
    isComplete: isComplete,
  };

  const books = getBooks();
  books.push(newBook);
  saveBooks(books);

  alert(`Buku "${title}" berhasil ditambahkan.`);
  document.getElementById('bookForm').reset();
  renderBooks();
}

function getBooks() {
  if (isStorageExist()) {
    const booksString = localStorage.getItem(STORAGE_KEY);
    return JSON.parse(booksString) || [];
  }
  return [];
}

function saveBooks(books) {
  if (isStorageExist()) {
    const booksString = JSON.stringify(books);
    localStorage.setItem(STORAGE_KEY, booksString);
  }
}

function createBookElement(book) {
  const bookItem = document.createElement('div');
  bookItem.setAttribute('data-bookid', book.id);
  bookItem.setAttribute('data-testid', 'bookItem');

  const title = document.createElement('h3');
  title.setAttribute('data-testid', 'bookItemTitle');
  title.innerText = book.title;

  const author = document.createElement('p');
  author.setAttribute('data-testid', 'bookItemAuthor');
  author.innerText = `Penulis: ${book.author}`;

  const year = document.createElement('p');
  year.setAttribute('data-testid', 'bookItemYear');
  year.innerText = `Tahun: ${book.year}`;

  const buttonContainer = document.createElement('div');

  const completeButton = document.createElement('button');
  completeButton.setAttribute('data-testid', 'bookItemIsCompleteButton');
  completeButton.innerText = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';
  completeButton.addEventListener('click', () => toggleBookStatus(book.id));

  const deleteButton = document.createElement('button');
  deleteButton.setAttribute('data-testid', 'bookItemDeleteButton');
  deleteButton.innerText = 'Hapus Buku';
  deleteButton.addEventListener('click', () => deleteBook(book.id));

  const editButton = document.createElement('button');
  editButton.setAttribute('data-testid', 'bookItemEditButton');
  editButton.innerText = 'Edit Buku';
  editButton.addEventListener('click', () => editBook(book.id));

  buttonContainer.append(completeButton, deleteButton, editButton);
  bookItem.append(title, author, year, buttonContainer);
  return bookItem;
}

function toggleBookStatus(bookId) {
  const books = getBooks();
  const bookIndex = books.findIndex(book => book.id === bookId);

  if (bookIndex !== -1) {
    books[bookIndex].isComplete = !books[bookIndex].isComplete;
    saveBooks(books);
    renderBooks();
    alert('Status buku berhasil diubah.');
  }
}

function deleteBook(bookId) {
  const confirmation = confirm('Apakah Anda yakin ingin menghapus buku ini?');
  if (confirmation) {
    const books = getBooks();
    const filteredBooks = books.filter(book => book.id !== bookId);
    saveBooks(filteredBooks);
    renderBooks();
    alert('Buku berhasil dihapus.');
  }
}

function renderBooks(booksToRender = getBooks()) {
  const incompleteBookshelfList = document.getElementById('incompleteBookList');
  const completeBookshelfList = document.getElementById('completeBookList');
  incompleteBookshelfList.innerHTML = '';
  completeBookshelfList.innerHTML = '';
  for (const book of booksToRender) {
    const bookElement = createBookElement(book);
    if (book.isComplete) {
      completeBookshelfList.append(bookElement);
    } else {
      incompleteBookshelfList.append(bookElement);
    }
  }
}

function searchBook() {
  const searchQuery = document.getElementById('searchBookTitle').value.toLowerCase();
  const books = getBooks();
  const filteredBooks = books.filter(book => book.title.toLowerCase().includes(searchQuery));
  renderBooks(filteredBooks);
}

function editBook(bookId) {
  const books = getBooks();
  const bookToEdit = books.find(book => book.id === bookId);

  if (bookToEdit) {
    const newTitle = prompt('Masukkan Judul baru:', bookToEdit.title);
    const newAuthor = prompt('Masukkan Penulis baru:', bookToEdit.author);
    const newYear = prompt('Masukkan Tahun baru:', bookToEdit.year);

    if (newTitle !== null && newAuthor !== null && newYear !== null) {
      bookToEdit.title = newTitle;
      bookToEdit.author = newAuthor;
      bookToEdit.year = parseInt(newYear);
      saveBooks(books);
      renderBooks();
      alert('Buku berhasil diedit!');
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const bookForm = document.getElementById('bookForm');
  bookForm.addEventListener('submit', (event) => {
    event.preventDefault();
    addBook();
  });

  const searchBookForm = document.getElementById('searchBook');
  searchBookForm.addEventListener('submit', (event) => {
    event.preventDefault();
    searchBook();
  });

  renderBooks();
});
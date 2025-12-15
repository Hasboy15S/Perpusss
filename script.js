const booksContainer = document.getElementById('booksContainer');
const loadingText = document.getElementById('loading');
const sectionTitle = document.getElementById('sectionTitle');


const modal = document.getElementById('bookModal');
const modalCover = document.getElementById('modalCover');
const modalTitle = document.getElementById('modalTitle');
const modalAuthor = document.getElementById('modalAuthor');
const modalDesc = document.getElementById('modalDesc');
const readBtn = document.getElementById('readBtn');


const famousIndoAuthors = [
'Tere Liye',
'Andrea Hirata',
'Pramoedya Ananta Toer',
'Habiburrahman El Shirazy',
'Dewi Lestari'
];


function renderBooks(books) {
booksContainer.innerHTML = '';


books.forEach(book => {
const cover = book.cover_i
? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
: 'https://via.placeholder.com/128x190?text=No+Cover';


const card = document.createElement('div');
card.className = 'bg-white rounded-xl shadow hover:shadow-lg transition p-3 cursor-pointer';


card.innerHTML = `
<img src="${cover}" class="h-48 w-full object-cover rounded mb-3" />
<h3 class="font-semibold text-sm line-clamp-2">${book.title}</h3>
<p class="text-xs text-gray-500">${book.author_name?.join(', ') || 'Unknown'}</p>
`;


card.onclick = () => openModal(book);
booksContainer.appendChild(card);
});
}


function openModal(book) {
modalCover.src = book.cover_i
? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
: 'https://via.placeholder.com/300x400';


modalTitle.innerText = book.title;
modalAuthor.innerText = book.author_name?.join(', ') || '-';
modalDesc.innerText = book.first_sentence?.join(' ') || 'Deskripsi belum tersedia.';


readBtn.onclick = () => {
window.location.href = `read.html?key=${book.key}`;
};


modal.classList.remove('hidden');
modal.classList.add('flex');
}


function closeModal() {
modal.classList.add('hidden');
modal.classList.remove('flex');
}


async function loadHomeBooks() {
loadingText.classList.remove('hidden');
const q = famousIndoAuthors.map(a => `author:${a}`).join(' OR ');
const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=10&language=ind`);
const data = await res.json();
renderBooks(data.docs);
loadingText.classList.add('hidden');
}


async function searchBooks() {
const query = document.getElementById('searchInput').value.trim();
const genre = document.getElementById('genreSelect').value;


let finalQuery = query || famousIndoAuthors.join(' ');
if (genre) finalQuery += ` subject:${genre}`;


loadingText.classList.remove('hidden');
const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(finalQuery)}&limit=40&language=ind`);
const data = await res.json();
renderBooks(data.docs);
loadingText.classList.add('hidden');
}


loadHomeBooks();
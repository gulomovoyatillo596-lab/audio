const form = document.getElementById('add-book-form');
const tableBody = document.getElementById('books-table-body');

async function renderTable() {
    const books = await getAllBooks();
    tableBody.innerHTML = '';
    
    books.forEach((book) => {
        let coverUrl = 'https://via.placeholder.com/60';
        if (book.coverBlob) {
            coverUrl = URL.createObjectURL(book.coverBlob);
        } else if (book.cover) {
            coverUrl = book.cover;
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${coverUrl}" class="table-cover" alt="Cover"></td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td><button class="action-btn" onclick="handleDelete(${book.id})"><i class="fas fa-trash"></i> O'chirish</button></td>
        `;
        tableBody.appendChild(tr);
    });
}

// Attach delete to window so inline onclick works
window.handleDelete = async function(id) {
    if (confirm("Rostdan ham bu kitobni o'chirmoqchimisiz?")) {
        await deleteBook(id);
        renderTable();
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('book-title').value;
    const author = document.getElementById('book-author').value;
    const coverFile = document.getElementById('book-cover').files[0];
    const audioFile = document.getElementById('book-audio').files[0];
    
    // Disable form and change button text
    const btnSubmit = form.querySelector('.btn-submit');
    const originalText = btnSubmit.textContent;
    btnSubmit.textContent = "Saqlanmoqda...";
    btnSubmit.disabled = true;

    try {
        await addBook({
            title,
            author,
            coverBlob: coverFile,
            audioBlob: audioFile
        });
        
        form.reset();
        await renderTable();
        alert("Yangi kitob muvaffaqiyatli qo'shildi!");
    } catch (err) {
        console.error("Xatolik:", err);
        alert("Kitobni saqlashda xatolik yuz berdi!");
    } finally {
        btnSubmit.textContent = originalText;
        btnSubmit.disabled = false;
    }
});

// Initial render
renderTable();

document.addEventListener('DOMContentLoaded', function() {
    const tablesContainer = document.getElementById('tables');
    const bookingForm = document.getElementById('booking-form');
    const paymentSection = document.getElementById('payment');
    const receiptSection = document.getElementById('receipt');
    const form = document.getElementById('form');
    const payBtn = document.getElementById('pay-btn');
    const backBtn = document.getElementById('back-btn');
    const whatsappLink = document.getElementById('whatsapp-link');

    // Data meja (simulasi)
    const tables = [
        { id: 1, status: 'available', bookedUntil: null },
        { id: 2, status: 'occupied', bookedUntil: '14:00' },
        { id: 3, status: 'available', bookedUntil: null },
        { id: 4, status: 'occupied', bookedUntil: '16:00' },
        { id: 5, status: 'available', bookedUntil: null },
        { id: 6, status: 'occupied', bookedUntil: '18:00' },
        { id: 7, status: 'available', bookedUntil: null },
        { id: 8, status: 'occupied', bookedUntil: '20:00' }
    ];

    let selectedTable = null;

    // Handle booking
    function handleBooking(table) {
        if (table.status === 'occupied') {
            document.getElementById('popup-message').textContent = `Meja full hingga jam ${table.bookedUntil}`;
            document.getElementById('popup').style.display = 'block';
        } else {
            selectedTable = table;
            window.location.href = 'payment.html';
        }
    }

    // Close popup
    function closePopup() {
        document.getElementById('popup').style.display = 'none';
    }

    // Attach event listeners to static tables
    function attachTableEvents() {
        const bookingBtns = document.querySelectorAll('.booking-btn');
        bookingBtns.forEach((btn, index) => {
            const table = tables[index];
            btn.addEventListener('click', () => handleBooking(table));
        });
    }

    // Pilih meja
    function selectTable(table) {
        if (table.status === 'occupied') return;
        selectedTable = table;
        document.getElementById('table-list').style.display = 'none';
        bookingForm.style.display = 'block';
    }

    // Submit form
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const time = document.getElementById('time').value;
        bookingForm.style.display = 'none';
        paymentSection.style.display = 'block';
    });

    // Handle payment
    function handlePayment() {
        const payName = document.getElementById('pay-name').value;
        const payEmail = document.getElementById('pay-email').value;
        const payTime = document.getElementById('pay-time').value;
        if (!payName || !payEmail || !payTime) {
            alert('Harap isi semua field pembayaran!');
            return;
        }
        // Simulasi kirim email
        alert('Struk telah dikirim ke email Anda!');
        // Update status meja
        selectedTable.status = 'occupied';
        selectedTable.bookedUntil = payTime.split('-')[1];
        updateTableDisplay(selectedTable.id);
        // WhatsApp link
        const receiptText = `Struk Booking Meja ${selectedTable.id} - Nama: ${payName} - Email: ${payEmail} - Jam: ${payTime}`;
        whatsappLink.href = `https://wa.me/6281234567890?text=${encodeURIComponent(receiptText)}`;
        // Show receipt
        document.getElementById('payment').style.display = 'none';
        document.getElementById('receipt').style.display = 'block';
    }

    // Update table display
    function updateTableDisplay(tableId) {
        const tableDivs = document.querySelectorAll('.table');
        const table = tables.find(t => t.id === tableId);
        const tableDiv = tableDivs[tableId - 1];
        tableDiv.className = `table ${table.status}`;
        tableDiv.innerHTML = `<p>Meja ${table.id}</p>`;
        if (table.status === 'occupied') {
            tableDiv.innerHTML += `<p>Full sampai ${table.bookedUntil}</p>`;
        } else {
            tableDiv.innerHTML += `<p>Tersedia</p>`;
        }
        const bookingBtn = document.createElement('button');
        bookingBtn.className = 'booking-btn';
        bookingBtn.textContent = 'Booking';
        bookingBtn.addEventListener('click', () => handleBooking(table));
        tableDiv.appendChild(bookingBtn);
    }

    // Load content from file
    async function loadContent(file) {
        const response = await fetch(file);
        const html = await response.text();
        document.getElementById('content').innerHTML = html;
    }

    // Show section
    function showSection(file) {
        loadContent(file);
    }

    // Initial load
    attachTableEvents();

    // Add event listeners for payment buttons
    payBtn.addEventListener('click', handlePayment);
    backBtn.addEventListener('click', function() {
        document.getElementById('payment').style.display = 'none';
        document.getElementById('table-list').style.display = 'block';
    });
});

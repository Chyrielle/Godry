document.querySelector('#orderFormContainer form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission behavior

    var resultElement = document.getElementById('result');
    resultElement.textContent = 'Pesanan Anda sedang diproses...';

    window.location.href = '/transaction.html';
});
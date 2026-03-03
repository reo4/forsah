document.getElementById('contact-form').addEventListener('submit', function (e) {
    function showContact(product) {
        document.getElementById('contact-section').style.display = 'block';
        document.getElementById('product-name').value = product;
    }

    function hideContact() {
        document.getElementById('contact-section').style.display = 'none';
    }

    document.getElementById('contact-form').addEventListener('submit', function (e) {
        e.preventDefault();
        alert('شكراً لتواصلك بخصوص ' + document.getElementById('product-name').value + '! سنقوم بالتواصل معك قريباً.');
        hideContact();
        this.reset();
    });

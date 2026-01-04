document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('signup-form');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        let isValid = true;
        let errorMessage = '';

        // Check if fields are filled
        if (!name) {
            isValid = false;
            errorMessage += 'Name is required.\n';
        }

        if (!email) {
            isValid = false;
            errorMessage += 'Email is required.\n';
        }

        if (!password) {
            isValid = false;
            errorMessage += 'Password is required.\n';
        }

        // Check email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email)) {
            isValid = false;
            errorMessage += 'Please enter a valid email address.\n';
        }

        if (isValid) {
            alert('Form submitted successfully!');
            form.reset();
        } else {
            alert(errorMessage);
        }
    });
});

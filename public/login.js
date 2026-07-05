document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form');
    const errorBox = document.getElementById('form-error');

    if (!form || !errorBox) {
        return;
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const username = form.username.value.trim();
        const password = form.password.value.trim();

        errorBox.classList.add('hidden');
        errorBox.textContent = '';

        try {
            const response = await fetch('/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (data.success) {
                window.location.href = '/dashboard';
            } else {
                errorBox.textContent = data.error || 'Login failed. Please try again.';
                errorBox.classList.remove('hidden');
            }
        } catch (error) {
            errorBox.textContent = 'Unable to reach the server. Please try again.';
            errorBox.classList.remove('hidden');
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    initializeStorage();

    const signupForm = document.getElementById('signupForm');
    const signinForm = document.getElementById('signinForm');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');

    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePasswordBtn.style.color = type === 'text' ? '#667eea' : '#888';
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', function(event) {
            event.preventDefault();
            clearSignupErrors();

            const name = document.getElementById('studentName').value.trim();
            const studentId = document.getElementById('studentId').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            let valid = true;

            if (!name) {
                showError('studentName', 'Full name is required');
                valid = false;
            }
            if (!studentId) {
                showError('studentId', 'Student ID is required');
                valid = false;
            } else if (!isValidStudentId(studentId)) {
                showError('studentId', 'Use format 2025-3-10-129');
                valid = false;
            }
            if (!email) {
                showError('email', 'Email is required');
                valid = false;
            } else if (!isValidEmail(email)) {
                showError('email', 'Please enter a valid email');
                valid = false;
            }
            if (!password) {
                showError('password', 'Password is required');
                valid = false;
            } else if (password.length < 6) {
                showError('password', 'Password must be at least 6 characters');
                valid = false;
            }

            if (!valid) {
                return;
            }

            const existingAccount = findAccountByEmail(email) || findAccountByStudentId(studentId);
            if (existingAccount) {
                if (existingAccount.email === email) {
                    showError('email', 'Email already registered');
                }
                if (existingAccount.studentId === studentId) {
                    showError('studentId', 'Student ID already registered');
                }
                return;
            }

            const account = {
                id: Date.now(),
                name,
                studentId,
                email,
                password,
                createdAt: new Date().toLocaleString()
            };

            const accounts = getAccounts();
            accounts.push(account);
            localStorage.setItem('ewuAccounts', JSON.stringify(accounts));

            window.location.href = 'signin.html?registered=true';
        });
    }

    if (signinForm) {
        displayRegisteredMessage();

        signinForm.addEventListener('submit', function(event) {
            event.preventDefault();
            clearSigninErrors();

            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            let valid = true;

            if (!email) {
                showError('email', 'Email is required');
                valid = false;
            } else if (!isValidEmail(email)) {
                showError('email', 'Please enter a valid email');
                valid = false;
            }
            if (!password) {
                showError('password', 'Password is required');
                valid = false;
            }

            if (!valid) {
                return;
            }

            const account = findAccountByEmail(email);
            if (!account || account.password !== password) {
                showError('password', 'Invalid email or password');
                return;
            }

            const currentUser = {
                id: account.id,
                name: account.name,
                studentId: account.studentId,
                email: account.email,
                signedInAt: new Date().toLocaleString()
            };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            saveSignInEvent(currentUser);

            window.location.href = 'student-dashboard.html';
        });
    }

    function initializeStorage() {
        if (!localStorage.getItem('ewuAccounts')) {
            localStorage.setItem('ewuAccounts', JSON.stringify([]));
        }
        if (!localStorage.getItem('signInEvents')) {
            localStorage.setItem('signInEvents', JSON.stringify([]));
        }
    }

    function getAccounts() {
        return JSON.parse(localStorage.getItem('ewuAccounts') || '[]');
    }

    function findAccountByEmail(email) {
        const accounts = getAccounts();
        return accounts.find(account => account.email.toLowerCase() === email.toLowerCase());
    }

    function findAccountByStudentId(studentId) {
        const accounts = getAccounts();
        return accounts.find(account => account.studentId.toLowerCase() === studentId.toLowerCase());
    }

    function saveSignInEvent(user) {
        const events = JSON.parse(localStorage.getItem('signInEvents') || '[]');
        events.push({
            id: Date.now(),
            name: user.name,
            email: user.email,
            studentId: user.studentId,
            signedInAt: user.signedInAt
        });
        localStorage.setItem('signInEvents', JSON.stringify(events));
    }

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function isValidStudentId(studentId) {
        const re = /^[0-9]{4}-[0-9]-[0-9]{2}-[0-9]{3}$/;
        return re.test(studentId);
    }

    function showError(field, message) {
        const errorElement = document.getElementById(`${field}-error`);
        if (!errorElement) return;
        errorElement.textContent = message;
        errorElement.style.display = 'block';

        const input = document.getElementById(field);
        if (input) {
            input.style.borderColor = '#e74c3c';
        }
    }

    function clearSignupErrors() {
        ['studentName', 'studentId', 'email', 'password'].forEach(field => {
            const errorElement = document.getElementById(`${field}-error`);
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.style.display = 'none';
            }
            const input = document.getElementById(field);
            if (input) {
                input.style.borderColor = '#e0e0e0';
            }
        });
    }

    function clearSigninErrors() {
        ['email', 'password'].forEach(field => {
            const errorElement = document.getElementById(`${field}-error`);
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.style.display = 'none';
            }
            const input = document.getElementById(field);
            if (input) {
                input.style.borderColor = '#e0e0e0';
            }
        });
    }

    function displayRegisteredMessage() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('registered') === 'true') {
            const statusMessage = document.getElementById('statusMessage');
            if (statusMessage) {
                statusMessage.style.display = 'block';
                statusMessage.textContent = 'Registration successful. Please sign in.';
            }
        }
    }
});

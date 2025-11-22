    const loginTab = document.querySelector('[data-tab="login"]');
        const signupTab = document.querySelector('[data-tab="signup"]');
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        const goToSignup = document.getElementById('go-to-signup');
        const goToLogin = document.getElementById('go-to-login');
        const loginBtn = document.getElementById('login-btn');
        const signupBtn = document.getElementById('signup-btn');
        const loginContainer = document.getElementById('login-container');
        const loginMessage = document.getElementById('login-message');
        const signupMessage = document.getElementById('signup-message');

        // Tab switching
        loginTab.addEventListener('click', () => {
            loginTab.classList.add('active');
            signupTab.classList.remove('active');
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
            clearMessages();
        });

        signupTab.addEventListener('click', () => {
            signupTab.classList.add('active');
            loginTab.classList.remove('active');
            signupForm.classList.add('active');
            loginForm.classList.remove('active');
            clearMessages();
        });

        // Form switching
        goToSignup.addEventListener('click', (e) => {
            e.preventDefault();
            signupTab.click();
        });

        goToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            loginTab.click();
        });

        // Signup functionality
        signupBtn.addEventListener('click', () => {
            const username = document.getElementById('signup-username').value.trim();
            const email = document.getElementById('signup-email').value.trim();
            const password = document.getElementById('signup-password').value;
            
            if (!username || !email || !password) {
                showMessage(signupMessage, 'Please fill in all fields', 'error');
                return;
            }
            
            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const existingUser = users.find(user => user.email === email);
            
            if (existingUser) {
                showMessage(signupMessage, 'User with this email already exists', 'error');
                return;
            }
            
            // Create new user
            const newUser = {
                id: Date.now().toString(),
                username,
                email,
                password, // NOTE: In a real app, you must hash the password (Security risk!)
                createdAt: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            showMessage(signupMessage, 'Account created successfully! Please login.', 'success');
            
            // Clear form
            document.getElementById('signup-username').value = '';
            document.getElementById('signup-email').value = '';
            document.getElementById('signup-password').value = '';
            
            // Switch to login form after a delay
            setTimeout(() => {
                loginTab.click();
                document.getElementById('login-email').value = email;
            }, 1500);
        });

        // Login functionality
        loginBtn.addEventListener('click', () => {
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;
            
            if (!email || !password) {
                showMessage(loginMessage, 'Please fill in all fields', 'error');
                return;
            }
            
            // Check if user exists
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(user => user.email === email && user.password === password);
            
            if (!user) {
                showMessage(loginMessage, 'Invalid email or password', 'error');
                return;
            }
            
            // Save current user to localStorage
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            // Redirect to home.html on successful login
            window.location.href = "home.html";
        });

        // --- Helper functions (Jo pehle commented the) ---

        function showMessage(element, message, type) {
            element.innerHTML = `<div class="message ${type}">${message}</div>`;
        }

        function clearMessages() {
            loginMessage.innerHTML = '';
            signupMessage.innerHTML = '';
        }
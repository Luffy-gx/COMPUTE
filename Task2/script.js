        const STORAGE_KEY = 'secureVaultEntries';
        const passwordListElement = document.getElementById('password-list');
        const noEntriesMessage = document.getElementById('no-entries-message');
        const newPasswordInput = document.getElementById('password');
        const toggleNewPasswordBtn = document.getElementById('toggle-new-password');

        // --- Core Functions: CRUD on LocalStorage ---

        /**
         * Loads password entries from localStorage.
         * @returns {Array<Object>} The array of password entries.
         */
        function loadPasswords() {
            try {
                const data = localStorage.getItem(STORAGE_KEY);
                return data ? JSON.parse(data) : [];
            } catch (e) {
                console.error("Error loading passwords from localStorage:", e);
                return [];
            }
        }

        /**
         * Saves the current array of password entries to localStorage.
         * @param {Array<Object>} entries - The array of password entries to save.
         */
        function savePasswords(entries) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
            } catch (e) {
                console.error("Error saving passwords to localStorage:", e);
                alert("Could not save passwords. Your browser's local storage might be full or disabled.");
            }
        }

        // --- DOM Rendering and Display Logic ---

        /**
         * Renders the list of passwords to the DOM.
         */
        function renderPasswordList() {
            const entries = loadPasswords();
            passwordListElement.innerHTML = ''; // Clear existing list

            if (entries.length === 0) {
                noEntriesMessage.style.display = 'block';
                return;
            }

            noEntriesMessage.style.display = 'none';

            entries.forEach((entry, index) => {
                const listItem = document.createElement('li');
                listItem.classList.add('password-entry');
                
                // For each entry, we create a distinct input field for its password
                listItem.innerHTML = `
                    <div class="entry-details">
                        <p><i class="fas fa-globe icon"></i> <strong>Website:</strong> <span>${entry.website}</span></p>
                        <p><i class="fas fa-user icon"></i> <strong>Username:</strong> <span>${entry.username}</span></p>
                        <p class="password-display">
                            <i class="fas fa-key icon"></i> <strong>Password:</strong> 
                            <input type="password" value="${entry.password}" readonly>
                            <button type="button" onclick="togglePasswordVisibility(this)">
                                <i class="fas fa-eye icon-yellow"></i>
                            </button>
                        </p>
                    </div>
                    <div class="entry-actions">
                        <button class="btn btn-delete" onclick="deletePasswordEntry(${index})">
                            <i class="fas fa-trash-alt"></i> Delete
                        </button>
                    </div>
                `;
                passwordListElement.appendChild(listItem);
            });
        }
        
        // --- Event Handlers ---

        /**
         * Adds a new password entry from the form fields.
         */
        function addPasswordEntry() {
            const website = document.getElementById('website').value.trim();
            const username = document.getElementById('username').value.trim();
            const password = newPasswordInput.value.trim();

            // Input validation
            if (!website || !username || !password) {
                alert('Please fill in all fields before saving.');
                return;
            }

            const entries = loadPasswords();
            const newEntry = { website, username, password };
            entries.push(newEntry);
            savePasswords(entries);

            // Clear form and re-render list
            document.getElementById('website').value = '';
            document.getElementById('username').value = '';
            newPasswordInput.value = '';
            newPasswordInput.type = 'password'; // Reset to password type
            toggleNewPasswordBtn.querySelector('i').className = 'fas fa-eye'; // Reset icon
            renderPasswordList();
        }

        /**
         * Toggles the visibility of a password field.
         * This function works for both the new password input and saved entries.
         * @param {HTMLElement} button - The "Show/Hide" button element (the one with the eye icon).
         */
        function togglePasswordVisibility(button) {
            const passwordInputField = button.previousElementSibling; // The input field is right before the button
            const icon = button.querySelector('i');

            if (passwordInputField.type === 'password') {
                passwordInputField.type = 'text';
                icon.className = 'fas fa-eye-slash icon-yellow'; // Change to eye-slash icon
            } else {
                passwordInputField.type = 'password';
                icon.className = 'fas fa-eye icon-yellow'; // Change back to eye icon
            }
        }

        // Attach toggle listener to the new password input's button
        toggleNewPasswordBtn.addEventListener('click', () => togglePasswordVisibility(toggleNewPasswordBtn));


        /**
         * Deletes a password entry by index.
         * @param {number} index - The index of the entry to delete.
         */
        function deletePasswordEntry(index) {
            if (!confirm('Are you sure you want to delete this entry?')) {
                return;
            }

            const entries = loadPasswords();
            entries.splice(index, 1); // Remove the entry at the specific index
            savePasswords(entries);
            renderPasswordList();
        }

        // --- Bonus: Password Generator Function ---

        document.getElementById('generate-password').addEventListener('click', () => {
            newPasswordInput.value = generatePassword(16); // Generate a 16-character password
            newPasswordInput.type = 'text'; // Show the generated password immediately
            toggleNewPasswordBtn.querySelector('i').className = 'fas fa-eye-slash'; // Update icon
        });

        /**
         * Generates a random, strong password.
         * @param {number} length - The desired length of the password.
         * @returns {string} The generated password string.
         */
        function generatePassword(length) {
            const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
            const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            const numbers = '0123456789';
            const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
            const allChars = lowerCase + upperCase + numbers + symbols;

            let password = '';
            // Ensure at least one of each type
            password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
            password += upperCase[Math.floor(Math.random() * upperCase.length)];
            password += numbers[Math.floor(Math.random() * numbers.length)];
            password += symbols[Math.floor(Math.random() * symbols.length)];

            // Fill the rest of the password length
            for (let i = password.length; i < length; i++) {
                password += allChars.charAt(Math.floor(Math.random() * allChars.length));
            }

            // Shuffle the password to ensure randomness
            password = password.split('').sort(() => Math.random() - 0.5).join('');

            return password;
        }

        // --- Initialization ---
        
        // Load and display passwords when the page loads
        document.addEventListener('DOMContentLoaded', renderPasswordList);
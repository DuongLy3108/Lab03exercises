//XÀI input.addEventListener('input', validateForm) for real-time validation
// Password regex: /^(?=.*[A-Z])(?=.*\d).{8,}$/ đây là dòng regex để chương trình nó nhận giới hạn từ và kiểu chữ sẽ như thế nào
// Use classList.add() and classList.remove() for styling
// Store validation state: { username: false, email: false, ... }

// We wrap everything in 'DOMContentLoaded'. Về cơ bản thì DOMContentLoaded là sự kiện tiêu chuẩn và tốt nhất để bắt đầu chạy code JavaScript tương tác với các phần tử trên trang của bạn.
// to ensure the HTML is loaded before the script runs.
document.addEventListener("DOMContentLoaded", function() {
// 
    // Nhận những thông tin cần thiết
    const form = document.getElementById('signupForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const submitBtn = document.getElementById('submitBtn');

    // Store validation state
    let validationState = {
        username: false,
        email: false,
        password: false,
        confirmPassword: false
    };

    // --- VALIDATION FUNCTIONS ---

    // // TODO: Check length (4-20) and alphanumeric
    function validateUsername(username) {
        const regex = /^[a-zA-Z0-9]{4,20}$/; //[a-zA-Z0-9]: Chỉ cho phép chữ cái (thường và hoa) và số. {4,20}: Yêu cầu độ dài phải từ 4 đến 20 ký tự. $: Kết thúc chuỗi.
        return regex.test(username);
    }

    // // TODO: Use regex for email validation
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //Regex.
        return emailRegex.test(email);
    }

    // // TODO: Check length >= 8, has uppercase, has number
    function validatePassword(password) {
        const hasMinLength = password.length >= 8;
        const hasUppercase = /[A-Z]/.test(password);
        const hasNumber = /\d/.test(password);
        return hasMinLength && hasUppercase && hasNumber;
    }

    // // TODO: Compare passwords
    function validatePasswordMatch(pass1, pass2) {
        return pass1 === pass2 && pass1.length > 0;
    }

    // --- FEEDBACK DISPLAY FUNCTIONS ---

    // // TODO: Display error message
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorField = document.getElementById(fieldId + 'Error');
        
        field.classList.remove('valid');
        field.classList.add('invalid');
        errorField.textContent = message; // Set error text
        errorField.classList.add('show'); // Make error text visible
    }

    // // TODO: Clear error message
    function clearError(fieldId) {
        const field = document.getElementById(fieldId);
        const errorField = document.getElementById(fieldId + 'Error');

        field.classList.remove('invalid');
        field.classList.add('valid');
        errorField.textContent = ''; // Clear error text
        errorField.classList.remove('show'); // Hide error text area
    }

    // --- VALIDATE ENTIRE FORM FUNCTION ---

    // // TODO: Validate all fields and enable/disable submit
    function validateForm() {
        // Check if all values in the state object are true
        const allValid = Object.values(validationState).every(status => status === true);
        // Enable/disable the submit button
        submitBtn.disabled = !allValid;
    }

    // --- ADD EVENT LISTENERS ---
    // // TODO: Add event listeners for real-time validation

    // 1. Tên tài khoản
    usernameInput.addEventListener('input', function() {
        const isValid = validateUsername(this.value);
        validationState.username = isValid;
        if (isValid) {
            clearError('username');
        } else {
            // This is the English error message
            showError('username', 'Username must be 4-20 characters and alphanumeric.');
        }
        validateForm();
    });

    // 2. Email
    emailInput.addEventListener('input', function() {
        const isValid = validateEmail(this.value);
        validationState.email = isValid;
        if (isValid) {
            clearError('email');
        } else {
            // This is the English error message
            showError('email', 'Please enter a valid email.');
        }
        validateForm();
    });

    // 3. Mật khẩu
    passwordInput.addEventListener('input', function() {
        const isValid = validatePassword(this.value);
        validationState.password = isValid;
        if (isValid) {
            clearError('password');
        } else {
            showError('password', 'Password must be min 8 characters, 1 uppercase and 1 number.');
        }
       
        const passwordsMatch = validatePasswordMatch(this.value, confirmPasswordInput.value);
        if (confirmPasswordInput.value.length > 0) {
            validationState.confirmPassword = passwordsMatch;
            if (passwordsMatch) {
                clearError('confirmPassword');
            } else {
                showError('confirmPassword', 'Passwords must match.');
            }
        }
        validateForm();
    });

    // 4. Xác nhận mật khẩu xem là có trùng với mật khẩu đã nhập trước đó ko
    confirmPasswordInput.addEventListener('input', function() {
        const passwordsMatch = validatePasswordMatch(passwordInput.value, this.value);
        validationState.confirmPassword = passwordsMatch;
        if (passwordsMatch) {
            clearError('confirmPassword');
        } else {
            showError('confirmPassword', 'Passwords you typed was not match. Please retype');
        }
        validateForm();
    });

    // 5. Nút Sumbit và xem là có chấp nhận hay là ko
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        
        // // TODO: Handle form submission
        if (!submitBtn.disabled) {
            alert('Sign up successful!');
            console.log('Form submitted!');
        }
    });
});
document.getElementById('email-form').addEventListener('submit', (e) => {
    e.preventDefault();

    
    const email = document.getElementById('useremail');
    const error_msg = document.getElementById('error-msg');
    const button = document.getElementById('submit-btn');
    
    error_msg.classList.add('hidden');
    email.classList.remove('error');
    button.classList.remove('btn-adjust');

    if (email.value === '') {
        error_msg.innerHTML = "Oops! Please add your email";
        email.classList.add('error');
        error_msg.classList.remove('hidden');
        button.classList.add('btn-adjust');
        return ;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(email.value)) {
        error_msg.innerHTML = "Oops! Please check your email";
        error_msg.classList.remove('hidden');
        email.classList.add('error');
        button.classList.add('btn-adjust');
        return ;
    }
})
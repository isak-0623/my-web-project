document.addEventListener('DOMContentLoaded', function() {

    const greetBtn = document.getElementById('greet-btn');
    const greetingMsg = document.getElementById('greeting-msg');

    if (greetBtn) {
        greetBtn.addEventListener('click', function() {
            const currentHour = new Date().getHours();
            let messageText;

            if (currentHour < 12) {
                messageText = "Good Morning! Start your day with a coffee.";
            } else if (currentHour < 18) {
                messageText = "Good Afternoon! Keep the momentum going.";
            } else {
                messageText = "Good Evening! Time to relax or debug.";
            }

            greetingMsg.textContent = messageText;
            greetingMsg.style.color = "#3498db";
        });
    }

    const contactForm = document.getElementById('contact-form');
    const emailInput = document.getElementById('email');
    const errorMsg = document.getElementById('error-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            
            const emailValue = emailInput.value;

            if (!emailValue.includes('@')) {
                event.preventDefault();
                
                errorMsg.style.display = 'block';
                emailInput.style.borderColor = 'red';
            } else {
                errorMsg.style.display = 'none';
                emailInput.style.borderColor = '#ccc';
                alert("Thank you! Your message would be sent now.");
            }
        });
    }

});
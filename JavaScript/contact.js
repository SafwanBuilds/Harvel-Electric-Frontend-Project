document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('form');
    const nameInput = document.querySelector('.nameinput');
    const emailInput = document.querySelector('.email-input');
    const phoneInput = document.querySelector('.numberinput');
    const submitBtn = document.querySelector('.submit-btn');

    
    phoneInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, ''); 
    });

    
    nameInput.addEventListener('input', function() {
        this.value = this.value.replace(/[0-9]/g, ''); 
    });

    submitBtn.addEventListener('click', function(e) {
        e.preventDefault();

        let isValid = true;
        let errorMessage = "";

       
        if (nameInput.value.trim() === "") {
            errorMessage += "• Enter Full Name.\n";
            isValid = false;
        }

        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            errorMessage += "• Enter Correct Email Address (@ is mandatory).\n";
            isValid = false;
        }

        
        if (phoneInput.value.length < 11) {
            errorMessage += "• Contact Number should be minimum of 11 Digits.\n";
            isValid = false;
        }

               if (!isValid) {
            alert("Correct the given below mistake:\n\n" + errorMessage);
        } else {
            alert("Thank You !\n Harvel Team will try to respond you as soon as possible");
            contactForm.reset(); 
        }
    });
});
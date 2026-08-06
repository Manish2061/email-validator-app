document.getElementById('form')
  .addEventListener('submit', (event) => {
    event.preventDefault();
    
    const email = document.querySelector('.js-email-input').value;
    const errMessage = document.querySelector('.js-errMessage');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (emailPattern.test(email)) {
      alert('Email is valid! Form Submitted.');
      errMessage.classList.add('hidden');
      document.getElementById('form').reset();
    }
    else {
      errMessage.classList.remove('hidden');
      errMessage.textContent = 'Please enter a valid email address.';
    }
  });
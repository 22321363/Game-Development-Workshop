
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('result');
  
    calculateBtn.addEventListener('click', function () {
      const participantRadios = document.querySelectorAll('input[name="type"]');
      const sessionCheckboxes = document.querySelectorAll('input[name="session"]:checked');
      const startDate = document.getElementById('startDate').value;
      const endDate = document.getElementById('endDate').value;
  
      if (!startDate || !endDate || sessionCheckboxes.length === 0) {
        alert("Please select participant type, sessions, and dates.");
        return;
      }
  
      let participantType = null;
      participantRadios.forEach(radio => {
        if (radio.checked) {
          participantType = radio.value;
        }
      });
  
      if (!participantType) {
        alert("Please select a participant type.");
        return;
      }
  
      const participantPrices = {
       
        Presenter: 100,
        Audience: 150
      };
  
      const sessionPrices = {
        1: 30,
        2: 40,
        3: 35,
        4: 50
      };
  
      const start = new Date(startDate);
      const end = new Date(endDate);
      const timeDiff = end - start;
      const days = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
  
      if (days <= 0) {
        alert("Invalid date range.");
        return;
      }
  
      const participantPrice = participantPrices[participantType];
      if (!participantPrice) {
        alert("Invalid participant type.");
        return;
      }
  
      let sessionTotal = 0;
      sessionCheckboxes.forEach(box => {
        const sessionId = parseInt(box.value);
        const sessionPrice = sessionPrices[sessionId];
  
        if (!isNaN(sessionPrice)) {
          sessionTotal += sessionPrice;
        }
      });
  
      let total = (participantPrice + sessionTotal) * days;
      let discountmessage = '';
  
      if (sessionCheckboxes.length > 2 && total > 1000) {
        const discount = total * 0.15;
        total = total - discount;
          discountmessage = `Since you have selected more than 2 sessions and the total is more than 1000 euros, you have a 15% discount, which is €${discount.toFixed(2)}.\n`;
      }
  
      const confirmed = confirm(
        `Registration Summary:\n\n` +
        `Participant Type: ${participantType} (€${participantPrice}/day)\n` +
        `Selected Sessions: ${sessionCheckboxes.length}\n` +
        `Number of Days: ${days}\n` +
        (discountmessage ? discountmessage + '\n' : '')+
        `\nTotal Cost: €${total.toFixed(2)}\n\n` +
        `Do you accept this amount?`
      );

  
      if (confirmed) {
        resultDiv.textContent = ` Thank you for registering! Your total cost is €${total.toFixed(2)}.`;
      alert(" Thank you for registering!")
      } else {
        resultDiv.textContent = " Registration canceled by the user.";
      alert("The regestraion is canceled.")
      }
    });

  
  

const contactForm = document.getElementById('contactForm');
const contactResult = document.getElementById('contactResult');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      alert("Please enter a valid email address.");
      return;
    }

    contactResult.textContent = " Thank you! Your message has been received.";
    contactForm.reset();
  });
}


  
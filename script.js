
document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('openModalBtn');
  const overlay = document.getElementById('relationModal');
  const closeBtn = document.getElementById('closeModal');
 
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
const authWrapper = document.getElementById('authWrapper');
const closeAuth = document.getElementById('closeAuth');

const signInNav = document.getElementById('signInNav');
const signUpNav = document.getElementById('signUpNav');




// Navbar buttons
// const signBtn = document.getElementById('signBtn');
// const signUpBtn = document.getElementById('signUpBtn');

  

  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const step3 = document.getElementById('step3');
  const step4 = document.getElementById('step4');
 // Corrected

  const continue1 = document.getElementById('continueStep1');
  const backBtn = document.getElementById('backBtn');
  const submitBtn = document.getElementById('submitBtn');
  const backToStep2 = document.getElementById('backToStep2');
  const finalSubmit = document.getElementById('finalSubmit');

  // ✅ Corrected these
  const backToStep3 = document.getElementById('backToStep3');
  const submitFinal = document.getElementById('submitContactForm');

  // Inputs
  const nameInput = document.getElementById('name');
  const lastNameInput = document.getElementById('last-name');
  const dobInput = document.getElementById('dob');
  const religionInput = document.getElementById('religion1');
  const communityInput = document.getElementById('community');
  const locationInput = document.getElementById('location');

  // ✅ Corrected these
  const emailInput = document.getElementById('contactEmail');
  const phoneInput = document.getElementById('contactPhone');

  const options = document.querySelectorAll('.option-btn');
  let selected = null;

  openBtn.onclick = () => {
    overlay.classList.add('open');
    step1.classList.add('active');
    step2.classList.remove('active');
    step3.classList.remove('active');
    step4.classList.remove('active');
    continue1.disabled = true;
  };

  closeBtn.onclick = () => overlay.classList.remove('open');
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });

  options.forEach(btn => {
    btn.addEventListener('click', () => {
      options.forEach(b => b.classList.remove('clicked'));
      btn.classList.add('clicked');
      selected = btn.dataset.choice;
      continue1.disabled = false;
    });
  });

  continue1.onclick = () => {
    if (selected) {
      step1.classList.remove('active');
      step2.classList.add('active');
    }
  };

  backBtn.onclick = () => {
    step2.classList.remove('active');
    step1.classList.add('active');
  };

  submitBtn.onclick = () => {
    const name = nameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const dob = dobInput.value.trim();

   

    step2.classList.remove('active');
    step3.classList.add('active');
  };

  backToStep2.onclick = () => {
    step3.classList.remove('active');
    step2.classList.add('active');
  };

  finalSubmit.onclick = () => {
    const religion = religionInput.value.trim();
    const community = communityInput.value.trim();
    const location = locationInput.value.trim();

    if (!religion || !community || !location) {
      console.log(religion,community,location)
      return;
    }

    step3.classList.remove('active');
    step4.classList.add('active');
  };

  // ✅ Back to Step 3
  backToStep3.onclick = () => {
    step4.classList.remove('active');
    step3.classList.add('active');
  };


  // ✅ Final Submit
  // submitFinal.onclick = () => {
  //   const email = emailInput.value.trim();
  //   const phone = phoneInput.value.trim();

  //   if (!email || !phone) {
  //     alert('Please enter Email and Phone Number.');
  //     return;
  //   }





  
  //   window.location.href = "home2.html";
  // };



  //sign

signInNav.addEventListener('click', () => {
  authWrapper.style.display = 'flex';
  container.classList.remove("right-panel-active"); // show sign in
});

signUpNav.addEventListener('click', () => {
  authWrapper.style.display = 'flex';
  container.classList.add("right-panel-active"); // show sign up
});

// Switch inside overlay
signUpButton.addEventListener('click', () => {
  container.classList.add("right-panel-active");
});
signInButton.addEventListener('click', () => {
  container.classList.remove("right-panel-active");
});

// Close modal
closeAuth.addEventListener('click', () => {
  authWrapper.style.display = 'none';
});


//
});


// --home2



let currentStep = 1;

function showStep(step) {
  // Hide all sections
  document.querySelectorAll('.sec6-section').forEach(s => s.classList.remove('open'));
  // Show the correct one
  document.querySelector(`.sec6-section[data-step="${step}"]`).classList.add('open');

  // Update stepper
  document.querySelectorAll('#sec6-stepper li').forEach((li, index) => {
    li.classList.remove('active', 'done');
    if (index + 1 < step) li.classList.add('done');
    if (index + 1 === step) li.classList.add('active');
  });
}

function nextStep(step) {
  currentStep = step + 1;
  showStep(currentStep);
}

function prevStep(step) {
  currentStep = step - 1;
  showStep(currentStep);
}

function submitForm() {
  const firstName = document.getElementById('firstName').value;
  const lastName  = document.getElementById('lastName').value;
  const dob       = document.getElementById('dob').value;
  const email     = document.getElementById('email').value;
  const phone     = document.getElementById('phone').value;

  alert(`Profile Created ✅\nName: ${firstName} ${lastName}\nDOB: ${dob}\nEmail: ${email}\nPhone: ${phone}`);
}

// ✅ Close form function
function closeForm() {
  const card = document.getElementById('sec6-formCard');
  card.style.display = 'none'; // hide card

}

// Init first step
showStep(1);





// --



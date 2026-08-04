/* ==========================================================================
   APEX PULSE FITNESS - MAIN JAVASCRIPT
   Clean Vanilla ES6+ Code
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STICKY HEADER & MOBILE NAVIGATION TOGGLE
     ------------------------------------------------------------------------ */
  const header = document.getElementById('header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Header Effect on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.backgroundColor = 'rgba(11, 14, 20, 0.98)';
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
      header.style.backgroundColor = 'rgba(11, 14, 20, 0.90)';
      header.style.boxShadow = 'none';
    }
  });

  // Toggle Mobile Menu
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
      hamburgerBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking navigation links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. ACTIVE NAVIGATION HIGHLIGHT ON SCROLL
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('section[id]');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-list a[href*="${sectionId}"]`);

      if (targetNavLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetNavLink.classList.add('active');
        } else {
          targetNavLink.classList.remove('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);

  /* ------------------------------------------------------------------------
     3. HERO STATS ANIMATED COUNTER
     ------------------------------------------------------------------------ */
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasAnimatedStats = false;

  function animateCounters() {
    statNumbers.forEach(stat => {
      const targetText = stat.getAttribute('data-target');
      const targetNum = parseInt(targetText, 10);
      const suffix = targetText.replace(/[0-9]/g, ''); // Extract +, k+, %, etc.
      let currentNum = 0;
      const increment = Math.ceil(targetNum / 40);

      const updateCounter = () => {
        currentNum += increment;
        if (currentNum >= targetNum) {
          stat.textContent = targetNum + suffix;
        } else {
          stat.textContent = currentNum + suffix;
          setTimeout(updateCounter, 30);
        }
      };

      updateCounter();
    });
  }

  // Trigger counters when hero section comes into view
  const heroSection = document.getElementById('hero');
  if (heroSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimatedStats) {
          animateCounters();
          hasAnimatedStats = true;
        }
      });
    }, { threshold: 0.3 });

    observer.observe(heroSection);
  }

  /* ------------------------------------------------------------------------
     4. PROGRAM FILTERING
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const programCards = document.querySelectorAll('.program-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle Active Button Class
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      programCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filterValue === 'all' || filterValue === category) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. PRICING BILLING TOGGLE (MONTHLY VS YEARLY)
     ------------------------------------------------------------------------ */
  const pricingToggle = document.getElementById('pricing-toggle');
  const amountElements = document.querySelectorAll('.plan-price .amount');

  if (pricingToggle) {
    pricingToggle.addEventListener('change', () => {
      const isYearly = pricingToggle.checked;

      amountElements.forEach(amountEl => {
        const monthlyPrice = amountEl.getAttribute('data-monthly');
        const yearlyPrice = amountEl.getAttribute('data-yearly');

        if (isYearly) {
          amountEl.textContent = yearlyPrice;
        } else {
          amountEl.textContent = monthlyPrice;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. DYNAMIC BMI CALCULATOR
     ------------------------------------------------------------------------ */
  const bmiForm = document.getElementById('bmi-form');
  const heightInput = document.getElementById('bmi-height');
  const weightInput = document.getElementById('bmi-weight');
  const heightLabel = document.getElementById('height-label');
  const weightLabel = document.getElementById('weight-label');
  const unitMetric = document.getElementById('unit-metric');
  const unitImperial = document.getElementById('unit-imperial');

  const bmiPlaceholder = document.getElementById('bmi-placeholder');
  const bmiScoreBox = document.getElementById('bmi-score-box');
  const bmiValueEl = document.getElementById('bmi-value');
  const bmiCategoryEl = document.getElementById('bmi-category');
  const bmiAdviceEl = document.getElementById('bmi-advice');

  // Unit Switch Handler
  function updateBmiLabels() {
    if (unitMetric.checked) {
      heightLabel.textContent = 'Height (cm)';
      heightInput.placeholder = 'e.g. 180';
      heightInput.min = '50';
      heightInput.max = '250';

      weightLabel.textContent = 'Weight (kg)';
      weightInput.placeholder = 'e.g. 75';
      weightInput.min = '20';
      weightInput.max = '300';
    } else {
      heightLabel.textContent = 'Height (inches)';
      heightInput.placeholder = 'e.g. 71';
      heightInput.min = '20';
      heightInput.max = '100';

      weightLabel.textContent = 'Weight (lbs)';
      weightInput.placeholder = 'e.g. 165';
      weightInput.min = '50';
      weightInput.max = '700';
    }
  }

  if (unitMetric && unitImperial) {
    unitMetric.addEventListener('change', updateBmiLabels);
    unitImperial.addEventListener('change', updateBmiLabels);
  }

  // Calculate BMI
  if (bmiForm) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const height = parseFloat(heightInput.value);
      const weight = parseFloat(weightInput.value);

      if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) return;

      let bmi = 0;
      if (unitMetric.checked) {
        // Metric: kg / (m)^2
        const heightInMeters = height / 100;
        bmi = weight / (heightInMeters * heightInMeters);
      } else {
        // Imperial: (lbs * 703) / (in)^2
        bmi = (weight * 703) / (height * height);
      }

      bmi = bmi.toFixed(1);

      // Determine Category & Guidance
      let category = '';
      let advice = '';
      let color = '#CCFF00';

      if (bmi < 18.5) {
        category = 'Underweight';
        advice = 'A targeted hypertrophy training regimen and balanced nutrition plan can build healthy lean muscle mass.';
        color = '#00F0FF';
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = 'Optimal Weight';
        advice = 'Outstanding balance! Focus on performance optimization, dynamic mobility, and functional strength.';
        color = '#CCFF00';
      } else if (bmi >= 25 && bmi <= 29.9) {
        category = 'Overweight';
        advice = 'Our High-Intensity HIIT & Zone 2 Endurance programs will help accelerate metabolic conditioning and fat loss.';
        color = '#FFA500';
      } else {
        category = 'Obesity Class';
        advice = 'We recommend working directly with our Master Physiologists to design a personalized athletic restoration plan.';
        color = '#FF4D4D';
      }

      // Display Result
      bmiPlaceholder.classList.add('hidden');
      bmiScoreBox.classList.remove('hidden');

      bmiValueEl.textContent = bmi;
      bmiValueEl.style.color = color;
      bmiCategoryEl.textContent = category;
      bmiAdviceEl.textContent = advice;
    });
  }

  /* ------------------------------------------------------------------------
     7. JOIN / CONTACT FORM CLIENT-SIDE VALIDATION
     ------------------------------------------------------------------------ */
  const joinForm = document.getElementById('join-form');
  const fullNameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const formSuccessMsg = document.getElementById('form-success-msg');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(phone);
  }

  function setError(inputElement, isInvalid) {
    const parentGroup = inputElement.closest('.form-group');
    if (parentGroup) {
      if (isInvalid) {
        parentGroup.classList.add('invalid');
      } else {
        parentGroup.classList.remove('invalid');
      }
    }
  }

  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Validate Full Name
      if (fullNameInput.value.trim().length < 2) {
        setError(fullNameInput, true);
        isValid = false;
      } else {
        setError(fullNameInput, false);
      }

      // Validate Email
      if (!validateEmail(emailInput.value.trim())) {
        setError(emailInput, true);
        isValid = false;
      } else {
        setError(emailInput, false);
      }

      // Validate Phone
      if (!validatePhone(phoneInput.value.trim())) {
        setError(phoneInput, true);
        isValid = false;
      } else {
        setError(phoneInput, false);
      }

      // Handle Success Submission
      if (isValid) {
        formSuccessMsg.classList.remove('hidden');
        joinForm.reset();

        // Clear success message after 6 seconds
        setTimeout(() => {
          formSuccessMsg.classList.add('hidden');
        }, 6000);
      }
    });

    // Real-time error removal on input
    [fullNameInput, emailInput, phoneInput].forEach(input => {
      if (input) {
        input.addEventListener('input', () => {
          setError(input, false);
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. VIP NEWSLETTER FORM SUBMISSION
     ------------------------------------------------------------------------ */
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterSuccess = document.getElementById('newsletter-success');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (validateEmail(newsletterEmail.value.trim())) {
        newsletterSuccess.classList.remove('hidden');
        newsletterForm.reset();

        setTimeout(() => {
          newsletterSuccess.classList.add('hidden');
        }, 4000);
      }
    });
  }
});
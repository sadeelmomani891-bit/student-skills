'use strict';

const helperData = {
  lina: {
    name: 'Lina', intro: 'Peer support for Web Design & Development.',
    type: 'Course tutoring', course: 'Web Design & Development',
    topics: 'HTML structure, CSS styling, responsive layouts',
    about: 'I can explain web design concepts and help you practise building accessible page layouts.',
    availability: 'Weekends', format: 'Online or campus meeting (sample)', language: 'English / Arabic'
  },
  omar: {
    name: 'Omar', intro: 'Conversation practice for English Communication.',
    type: 'Language practice', course: 'English Communication',
    topics: 'Conversation, pronunciation, listening practice',
    about: 'I can help students practise everyday and academic English in a relaxed conversation.',
    availability: 'Evenings', format: 'Online (sample)', language: 'English / Arabic'
  },
  sara: {
    name: 'Sara', intro: 'Study support for Mathematics I.',
    type: 'Course tutoring', course: 'Mathematics I',
    topics: 'Algebra, calculus basics, practice problems',
    about: 'I can break down math topics into steps and work through sample exercises with you.',
    availability: 'Weekdays', format: 'Campus meeting (sample)', language: 'Arabic / English'
  },
  yazan: {
    name: 'Yazan', intro: 'Practical support for Photography Basics.',
    type: 'Creative skills', course: 'Photography Basics (workshop)',
    topics: 'Camera settings, lighting, composition',
    about: 'I can demonstrate basic camera techniques and give feedback on practice photos.',
    availability: 'Weekends', format: 'Campus or outdoor practice (sample)', language: 'Arabic'
  },
  rana: {
    name: 'Rana', intro: 'CV and writing support for Career Preparation.',
    type: 'Career support', course: 'Career Preparation',
    topics: 'CV structure, skills section, professional writing',
    about: 'I can help organise your CV and suggest ways to describe skills and experience clearly.',
    availability: 'Evenings', format: 'Online (sample)', language: 'Arabic / English'
  }
};

// T01: search helpers and filter by service type and availability.
const searchBox = document.getElementById('search');
if (searchBox) {
  const cards = Array.from(document.querySelectorAll('.helper-card'));
  const category = document.getElementById('category');
  const availability = document.getElementById('availability');
  const count = document.getElementById('result-count');
  const noResults = document.getElementById('no-results');

  function filterHelpers() {
    const text = searchBox.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const searchMatch = card.dataset.name.includes(text);
      const categoryMatch = category.value === 'all' || card.dataset.category === category.value;
      const timeMatch = availability.value === 'all' || card.dataset.availability === availability.value;
      const show = searchMatch && categoryMatch && timeMatch;
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = `Showing ${visible} ${visible === 1 ? 'helper' : 'helpers'}`;
    noResults.hidden = visible !== 0;
  }
  searchBox.addEventListener('input', filterHelpers);
  category.addEventListener('change', filterHelpers);
  availability.addEventListener('change', filterHelpers);
  document.getElementById('reset').addEventListener('click', () => {
    searchBox.value = '';
    category.value = 'all';
    availability.value = 'all';
    filterHelpers();
    searchBox.focus();
  });
}

// Load profile details from the helper query string.
const helperName = document.getElementById('helper-name');
if (helperName) {
  const key = new URLSearchParams(window.location.search).get('helper') || 'lina';
  const helper = helperData[key] || helperData.lina;
  ['name', 'intro', 'type', 'course', 'topics', 'about', 'availability', 'format', 'language'].forEach((field) => {
    const target = document.getElementById(`helper-${field}`);
    if (target) target.textContent = helper[field];
  });
  const dateField = document.getElementById('date');
  const now = new Date();
  dateField.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  // T02: validate request fields and show a local-only confirmation.
  document.getElementById('request-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const message = document.getElementById('confirmation');
    message.textContent = '';
    if (!form.checkValidity()) {
      form.reportValidity();
      message.textContent = 'Please complete all required fields with valid information.';
      message.classList.add('alert-error');
      message.classList.remove('alert-success');
      return;
    }
    const requestedDate = new Date(`${dateField.value}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (requestedDate < today) {
      message.textContent = 'Please choose today or a future date.';
      dateField.focus();
      message.classList.add('alert-error');
      message.classList.remove('alert-success');
      return;
    }
    message.textContent = `Request details for ${helper.name} are valid. This is a prototype only; no booking was sent.`;
    message.classList.add('alert-success');
    message.classList.remove('alert-error');
    message.focus();
  });
}

// T03: filter benefits cards by category.
const benefitType = document.getElementById('benefit-type');
if (benefitType) {
  const cards = Array.from(document.querySelectorAll('.benefit-card'));
  const count = document.getElementById('benefit-count');
  const empty = document.getElementById('benefit-empty');
  benefitType.addEventListener('change', () => {
    let visible = 0;
    cards.forEach((card) => {
      const show = benefitType.value === 'all' || card.dataset.type === benefitType.value;
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = `Showing ${visible} ${visible === 1 ? 'benefit' : 'benefits'}`;
    empty.hidden = visible !== 0;
  });
}

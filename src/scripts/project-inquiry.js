export function initProjectInquiry() {
  // The main page markup is injected by main.js, so query the form only
  // after that markup exists (when this initializer is called).
  const form = document.querySelector('#project-inquiry-form');
  if (!form) return;

  const steps = [...form.querySelectorAll('.inquiry-step')];
  const back = document.querySelector('#inquiry-back');
  const next = document.querySelector('#inquiry-next');
  const success = document.querySelector('#inquiry-success');
  const progress = document.querySelector('#inquiry-progress-bar');
  const stepLabel = document.querySelector('#inquiry-step-label');
  const percent = document.querySelector('#inquiry-progress-percent');
  const restart = document.querySelector('#inquiry-restart');
  let current = 1;

  const labels = {
    projectType: 'Project type',
    location: 'Project location',
    projectSize: 'Project size',
    budget: 'Estimated budget',
    timeline: 'Preferred timeline',
    projectDetails: 'Project details',
    fullName: 'Name',
    email: 'Email',
    phone: 'Phone',
    contactMethod: 'Preferred contact'
  };

  function showStep(number) {
    current = number;
    steps.forEach((step) => step.classList.toggle('is-active', Number(step.dataset.step) === number));
    const value = Math.round((number / steps.length) * 100);
    progress.style.width = `${value}%`;
    stepLabel.textContent = `STEP 0${number} / 0${steps.length}`;
    percent.textContent = `${value}%`;
    back.disabled = number === 1;
    next.innerHTML = number === steps.length ? 'SUBMIT INQUIRY <span>↗</span>' : 'CONTINUE <span>↗</span>';
    const active = steps[number - 1];
    active.querySelector('.inquiry-error').textContent = '';
  }

  function validateStep() {
    const active = steps[current - 1];
    const error = active.querySelector('.inquiry-error');
    const fields = [...active.querySelectorAll('input, select, textarea')];
    for (const field of fields) {
      if (field.type === 'radio') {
        const group = active.querySelectorAll(`input[name="${field.name}"]`);
        if (![...group].some((item) => item.checked)) {
          error.textContent = 'Please select a project type to continue.';
          return false;
        }
        continue;
      }
      if (field.type === 'checkbox' && !field.checked) {
        error.textContent = 'Please confirm the contact permission to continue.';
        return false;
      }
      if (!field.checkValidity()) {
        field.reportValidity();
        error.textContent = 'Please complete the required fields before continuing.';
        return false;
      }
    }
    error.textContent = '';
    return true;
  }

  function collectData() {
    const data = Object.fromEntries(new FormData(form).entries());
    data.projectType = form.querySelector('input[name="projectType"]:checked')?.value || '';
    return data;
  }

  function renderSummary(data) {
    const summary = document.querySelector('#inquiry-summary');
    const rows = [
      ['PROJECT', data.projectType],
      ['LOCATION', data.location],
      ['BUDGET', data.budget],
      ['TIMELINE', data.timeline],
      ['CONTACT', data.fullName]
    ];
    summary.innerHTML = rows.map(([label, value]) =>
      `<div><span>${label}</span><strong>${escapeHTML(value || '—')}</strong></div>`
    ).join('');
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  next.addEventListener('click', () => {
    if (!validateStep()) return;
    if (current < steps.length) {
      showStep(current + 1);
      return;
    }

    const data = collectData();
    const reference = `NL-${Date.now().toString().slice(-6)}`;
    // Demo only: keeps the submitted brief in this browser session, not on a server.
    try {
      sessionStorage.setItem('northline-demo-inquiry', JSON.stringify({ reference, submittedAt: new Date().toISOString(), data }));
    } catch (error) {
      console.warn('Unable to save demo inquiry in this browser session.', error);
    }
    document.querySelector('#inquiry-reference').textContent = reference;
    renderSummary(data);
    form.hidden = true;
    document.querySelector('.inquiry-progress').hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  back.addEventListener('click', () => {
    if (current > 1) showStep(current - 1);
  });

  restart.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    success.hidden = true;
    document.querySelector('.inquiry-progress').hidden = false;
    showStep(1);
  });

  form.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA') {
      event.preventDefault();
      next.click();
    }
  });

  showStep(1);
}

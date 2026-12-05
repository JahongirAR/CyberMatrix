import { executeAlgorithm, getAlgorithmCatalog, getAlgorithmGroups, initializeAlgorithmInterface } from '../algorithmLab/algorithmLab.js';

const page = document.body.dataset.page;
const themeToggles = [...document.querySelectorAll('.theme-toggle')];
const themeLabels = [...document.querySelectorAll('[data-theme-label]')];
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme, persist = false) {
  const activeTheme = theme === 'dark' ? 'dark' : 'light';
  const isDark = activeTheme === 'dark';

  document.documentElement.dataset.theme = activeTheme;
  themeToggles.forEach(toggle => {
    toggle.setAttribute('aria-checked', String(isDark));
    toggle.title = `Ko‘rinish rejimi: ${isDark ? 'Tungi' : 'Kunduz'}`;
  });
  themeLabels.forEach(label => {
    label.textContent = isDark ? 'Tungi' : 'Kunduz';
  });
  themeColor.content = isDark ? '#0d1117' : '#f3f7fd';

  if (persist) {
    try {
      localStorage.setItem('shifrlab-theme', activeTheme);
    } catch {
      // Theme switching remains available when browser storage is disabled.
    }
  }
}

applyTheme(document.documentElement.dataset.theme);
themeToggles.forEach(toggle => {
  toggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, true);
  });
});

window.addEventListener('storage', event => {
  if (event.key === 'shifrlab-theme') applyTheme(event.newValue);
});

if (page === 'algorithm-interface') {
  initializeAlgorithmInterface(document.body.dataset.algorithm);
}

if (page === 'home') {
  const menuToggle = document.querySelector('#menu-toggle');
  const siteMenu = document.querySelector('#site-menu');
  const menuClose = document.querySelector('#menu-close');

  function closeMenu(restoreFocus = false) {
    if (siteMenu.hidden) return;
    siteMenu.hidden = true;
    document.documentElement.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'To‘liq ekran menyuni ochish');
    if (restoreFocus) menuToggle.focus();
  }

  menuToggle.addEventListener('click', () => {
    siteMenu.hidden = false;
    document.documentElement.classList.add('menu-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'To‘liq ekran menyuni yopish');
    menuClose.focus();
  });
  menuClose.addEventListener('click', () => closeMenu(true));
  siteMenu.addEventListener('click', event => {
    if (event.target === siteMenu) closeMenu(true);
  });
  siteMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(true);
      return;
    }
    if (event.key !== 'Tab') return;

    const focusableItems = [...siteMenu.querySelectorAll('a[href], button:not(:disabled), summary')]
      .filter(item => item.getClientRects().length > 0);
    const firstItem = focusableItems[0];
    const lastItem = focusableItems[focusableItems.length - 1];
    if (event.shiftKey && document.activeElement === firstItem) {
      event.preventDefault();
      lastItem.focus();
    } else if (!event.shiftKey && document.activeElement === lastItem) {
      event.preventDefault();
      firstItem.focus();
    }
  });


  const algorithmTypes = getAlgorithmGroups();
  const algorithmCatalog = getAlgorithmCatalog();
  const algorithmsById = new Map(algorithmCatalog.map(algorithm => [algorithm.id, algorithm]));
  const algorithmTypeById = new Map(algorithmTypes.flatMap(type => type.algorithms.map(id => [id, type.id])));
  const walkthroughLab = document.querySelector('#walkthrough-lab');
  const typeRing = walkthroughLab.querySelector('[data-type-ring]');
  const algorithmRing = walkthroughLab.querySelector('[data-algorithm-ring]');
  const workbenchForm = walkthroughLab.querySelector('#walkthrough-form');
  const parameterPanel = walkthroughLab.querySelector('[data-workbench-parameters]');
  const actionPanel = walkthroughLab.querySelector('[data-workbench-actions]');
  const input = walkthroughLab.querySelector('#walkthrough-input');
  const output = walkthroughLab.querySelector('#walkthrough-output');
  const feedback = walkthroughLab.querySelector('#walkthrough-feedback');
  const processCard = walkthroughLab.querySelector('.process-card');
  const copyResultButton = walkthroughLab.querySelector('[data-copy-result]');
  let selectedTypeId = algorithmTypeById.get('caesar') ?? algorithmTypes[0].id;
  let selectedAlgorithmId = 'caesar';

  function setJourneyStep(currentStep) {
    walkthroughLab.querySelectorAll('[data-journey-step]').forEach(step => {
      const active = Number(step.dataset.journeyStep) === currentStep;
      step.classList.toggle('is-current', active);
      step.classList.toggle('is-complete', Number(step.dataset.journeyStep) < currentStep);
      if (active) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
  }

  function setProcessStage(stage, title, caption, state = 'running') {
    processCard.dataset.processState = state;
    processCard.querySelector('[data-process-title]').textContent = title;
    processCard.querySelector('[data-process-caption]').textContent = caption;
    processCard.querySelector('[data-process-progress]').style.width = `${Math.max(0, Math.min(100, ((stage - 1) / 3) * 100))}%`;
    processCard.querySelectorAll('[data-process-step]').forEach(step => {
      const stepNumber = Number(step.dataset.processStep);
      step.classList.toggle('is-complete', state === 'success' || stepNumber < stage);
      step.classList.toggle('is-current', state === 'running' && stepNumber === stage);
      step.classList.toggle('is-failed', state === 'error' && stepNumber === stage);
    });
  }

  function setOrbitPaused(paused) {
    walkthroughLab.dataset.paused = String(paused);
    walkthroughLab.querySelector('[data-orbit-state]').textContent = paused ? 'TANLOV PAUZADA' : 'AVTO AYLANISH';
    const activeType = algorithmTypes.find(type => type.id === selectedTypeId) ?? algorithmTypes[0];
    const activeAlgorithm = algorithmsById.get(selectedAlgorithmId);
    walkthroughLab.querySelector('[data-picker-hint]').textContent = paused
      ? `${activeType.label}: ${activeAlgorithm?.title ?? 'algoritm'} tanlandi. Amalni muvaffaqiyatli bajarsangiz, halqalar yana aylanadi.`
      : 'Halqalar aylanadi. Istalgan toifa yoki algoritmni tanlab, amaliyotni boshlang.';
  }

  function createOrbitChoice({ className, angle, label, mark, selected, onClick }) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.style.setProperty('--item-angle', `${angle}deg`);
    button.style.setProperty('--item-counter-angle', `${-angle}deg`);
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', String(selected));
    button.disabled = walkthroughLab.dataset.busy === 'true';
    const content = document.createElement('span');
    content.className = 'orbit-choice-content';
    if (mark) {
      const markElement = document.createElement('span');
      markElement.className = 'orbit-choice-mark';
      markElement.textContent = mark;
      content.append(markElement);
    }
    const labelElement = document.createElement('span');
    labelElement.className = 'orbit-choice-label';
    labelElement.textContent = label;
    content.append(labelElement);
    button.append(content);
    button.addEventListener('focus', () => setOrbitPaused(true));
    button.addEventListener('click', onClick);
    return button;
  }

  function renderTypeRing() {
    typeRing.replaceChildren(...algorithmTypes.map((type, index) => createOrbitChoice({
      className: 'orbit-choice orbit-type-choice',
      angle: 104 + index * 152 / Math.max(1, algorithmTypes.length - 1),
      label: type.label,
      selected: type.id === selectedTypeId,
      onClick: () => {
        selectedTypeId = type.id;
        if (!type.algorithms.includes(selectedAlgorithmId)) selectedAlgorithmId = type.algorithms[0];
        setOrbitPaused(true);
        renderPicker('type');
        renderWorkbench();
        setJourneyStep(2);
      },
    })));
  }

  function renderAlgorithmRing() {
    const type = algorithmTypes.find(item => item.id === selectedTypeId) ?? algorithmTypes[0];
    const availableAlgorithms = type.algorithms.map(id => algorithmsById.get(id)).filter(Boolean);
    algorithmRing.replaceChildren(...availableAlgorithms.map((algorithm, index) => createOrbitChoice({
      className: 'orbit-choice orbit-algorithm-choice',
      angle: 104 + index * 152 / Math.max(1, availableAlgorithms.length - 1),
      label: algorithm.title,
      mark: algorithm.mark,
      selected: algorithm.id === selectedAlgorithmId,
      onClick: () => {
        selectedAlgorithmId = algorithm.id;
        selectedTypeId = algorithmTypeById.get(algorithm.id) ?? selectedTypeId;
        setOrbitPaused(true);
        renderPicker('algorithm');
        renderWorkbench();
        setJourneyStep(2);
      },
    })));
  }

  function renderPicker(focusRing = null) {
    renderTypeRing();
    renderAlgorithmRing();
    if (focusRing) {
      const ring = focusRing === 'type' ? typeRing : algorithmRing;
      [...ring.getElementsByTagName('button')]
        .find(button => button.getAttribute('aria-pressed') === 'true')
        ?.focus({ preventScroll: true });
    }
  }

  function createField(field) {
    const wrapper = document.createElement('div');
    wrapper.className = 'workbench-field';
    const id = `walkthrough-field-${field.name}`;
    const label = document.createElement('label');
    label.className = 'workbench-label';
    label.htmlFor = id;
    label.textContent = field.label;
    let control;
    if (field.type === 'select') {
      control = document.createElement('select');
      (field.options ?? []).forEach(optionValue => {
        const option = document.createElement('option');
        option.value = optionValue;
        option.textContent = optionValue;
        control.append(option);
      });
    } else {
      control = document.createElement('input');
      control.type = field.type ?? 'text';
      control.placeholder = field.placeholder ?? '';
      control.autocomplete = 'off';
      if (control.type === 'number') control.inputMode = 'numeric';
    }
    control.id = id;
    control.className = 'workbench-input workbench-field-control';
    control.dataset.walkthroughField = field.name;
    control.value = field.value ?? '';
    wrapper.append(label, control);
    return wrapper;
  }

  function renderWorkbench() {
    const algorithm = algorithmsById.get(selectedAlgorithmId) ?? algorithmCatalog[0];
    const type = algorithmTypes.find(item => item.id === selectedTypeId) ?? algorithmTypes[0];
    walkthroughLab.querySelector('[data-selected-type]').textContent = type.groupLabel;
    walkthroughLab.querySelector('[data-workbench-title]').textContent = algorithm.title;
    walkthroughLab.querySelector('[data-workbench-mark]').textContent = algorithm.mark;
    walkthroughLab.querySelector('[data-workbench-description]').textContent = algorithm.intro;
    walkthroughLab.querySelector('[data-workbench-formula]').textContent = algorithm.formula;
    walkthroughLab.querySelector('[data-process-algorithm]').textContent = algorithm.title;
    walkthroughLab.querySelector('[data-input-label]').textContent = algorithm.inputLabel;
    input.value = algorithm.inputValue;
    input.placeholder = algorithm.inputPlaceholder;
    parameterPanel.replaceChildren(...algorithm.fields.map(createField));
    actionPanel.replaceChildren(...algorithm.actions.map(action => {
      const button = document.createElement('button');
      const labels = { encrypt: 'Shifrlash', decrypt: 'Deshifrlash', digest: 'Xesh hisoblash', calculate: 'Hisoblash' };
      const icons = { encrypt: 'ph-lock-key', decrypt: 'ph-lock-key-open', digest: 'ph-fingerprint', calculate: 'ph-function' };
      button.type = 'button';
      button.className = action === algorithm.actions[0] ? 'button button-primary workbench-action' : 'button button-outline workbench-action';
      button.dataset.action = action;
      button.textContent = labels[action] ?? 'Hisoblash';
      const icon = document.createElement('i');
      icon.className = `ph ${icons[action] ?? 'ph-arrow-right'}`;
      icon.setAttribute('aria-hidden', 'true');
      button.append(icon);
      return button;
    }));
    output.value = '';
    copyResultButton.disabled = true;
    feedback.textContent = algorithm.id === 'aes'
      ? 'Parol va sinov matnidan foydalaning; haqiqiy maxfiy ma’lumotlarni kiritmang.'
      : 'O‘quv demo: haqiqiy maxfiy ma’lumotlardan foydalanmang.';
    feedback.dataset.state = 'ready';
    setJourneyStep(1);
    setProcessStage(0, 'Jarayonni boshlang', 'Tanlangan algoritm bilan matningiz shu brauzerda hisoblanadi.', 'ready');
    walkthroughLab.querySelector('.workbench-bottom > a').href = './algorithmLibrary.html';
  }

  workbenchForm.addEventListener('submit', event => event.preventDefault());
  input.addEventListener('focus', () => setJourneyStep(2));
  parameterPanel.addEventListener('focusin', () => setJourneyStep(2));
  copyResultButton.addEventListener('click', async () => {
    if (!output.value) return;
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(output.value);
      else {
        output.focus();
        output.select();
        if (!document.execCommand('copy')) throw new Error('Nusxa olish qo‘llab-quvvatlanmaydi.');
      }
      feedback.textContent = 'Natija nusxalandi.';
      feedback.dataset.state = 'success';
    } catch (error) {
      feedback.textContent = error instanceof Error ? error.message : 'Natijani nusxalab bo‘lmadi.';
      feedback.dataset.state = 'error';
    }
  });

  actionPanel.addEventListener('click', async event => {
    const button = event.target.closest('button[data-action]');
    if (!button || button.disabled) return;
    setOrbitPaused(true);
    walkthroughLab.dataset.busy = 'true';
    walkthroughLab.querySelectorAll('.orbit-choice').forEach(choice => { choice.disabled = true; });
    button.disabled = true;
    output.value = '';
    copyResultButton.disabled = true;
    feedback.dataset.state = 'pending';
    feedback.textContent = 'Hisoblanmoqda…';
    setJourneyStep(2);
    setProcessStage(1, 'Tayyorlanmoqda…', 'Kiritilgan matn va kalit tekshirilmoqda.');
    const fields = Object.fromEntries([...parameterPanel.querySelectorAll('[data-walkthrough-field]')]
      .map(field => [field.dataset.walkthroughField, field.value]));
    try {
      await new Promise(resolve => setTimeout(resolve, 220));
      setProcessStage(2, 'Hisoblanmoqda…', `${algorithmsById.get(selectedAlgorithmId).title} amali bajarilmoqda.`);
      const result = await executeAlgorithm(selectedAlgorithmId, button.dataset.action, input.value, fields);
      await new Promise(resolve => setTimeout(resolve, 220));
      setProcessStage(3, 'Natija tayyorlanmoqda…', 'Hisoblangan natija xavfsiz tarzda oynaga chiqarilmoqda.');
      await new Promise(resolve => setTimeout(resolve, 180));
      output.value = result.output;
      copyResultButton.disabled = !result.output;
      feedback.textContent = result.status ?? 'Tayyor. Natija brauzerda hisoblandi.';
      feedback.dataset.state = 'success';
      setProcessStage(4, 'Amal bajarildi', `${algorithmsById.get(selectedAlgorithmId).title} — natija quyida tayyor.`, 'success');
      setJourneyStep(3);
      setOrbitPaused(false);
    } catch (error) {
      feedback.textContent = error instanceof Error ? error.message : 'Hisoblashda xatolik yuz berdi.';
      feedback.dataset.state = 'error';
      setProcessStage(2, 'Hisoblab bo‘lmadi', 'Kiritilgan matn yoki kalitni tekshirib, yana urinib ko‘ring.', 'error');
      setJourneyStep(2);
    } finally {
      button.disabled = false;
      walkthroughLab.dataset.busy = 'false';
      walkthroughLab.querySelectorAll('.orbit-choice').forEach(choice => { choice.disabled = false; });
    }
  });

  renderPicker();
  renderWorkbench();
}

if (page === 'ctf') {
  const challenges = [...document.querySelectorAll('[data-challenge]')];
  const solvedCount = document.querySelector('#solved-count');
  const progress = document.querySelector('#score-progress');
  let solved = 0;

  challenges.forEach(card => {
    const form = card.querySelector('.answer-form');
    const input = form.querySelector('input');
    const feedback = form.querySelector('.challenge-feedback');
    const expected = form.dataset.answer;
    const flag = form.dataset.flag;

    form.addEventListener('submit', event => {
      event.preventDefault();
      const answer = input.value.toLocaleLowerCase('uz').replace(/[\s_{}-]/g, '');

      if (answer === expected) {
        if (!card.classList.contains('is-solved')) {
          solved += 1;
          solvedCount.textContent = String(solved);
          progress.style.width = `${(solved / challenges.length) * 100}%`;
          card.classList.add('is-solved');
        }
        feedback.textContent = `To‘g‘ri! Flag: ${flag}`;
        input.disabled = true;
        form.querySelector('button').disabled = true;
      } else {
        feedback.textContent = input.value.trim() ? 'Hali mos kelmadi. Shifr turi va maslahatni yana tekshiring.' : 'Avval yechimingizni kiriting.';
      }
    });
  });
}
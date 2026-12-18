(() => {
  'use strict';
  const calculator = document.querySelector('[data-savings-calculator]');
  if (!calculator) return;
  const get = name => calculator.querySelector('#savings-' + name);
  const salary = get('salary');
  const count = get('count');
  const role = get('role');
  const oncost = get('oncost');
  const currency = new Intl.NumberFormat('en-GB', {style: 'currency', currency: 'GBP', maximumFractionDigits: 0});
  const money = amount => currency.format(amount);
  let announcement;
  salary.value = '32000';
  function render(announce = true) {
    const teamSize = Number(count.value);
    const annualUK = Number(salary.value) * (1 + Number(oncost.value) / 100) * teamSize;
    const monthlySprings = Number(role.value) * teamSize;
    const annualSprings = monthlySprings * 12;
    const difference = Math.round((annualUK - annualSprings) * 100) / 100;
    const saving = difference >= 0;
    get('salary-value').textContent = money(Number(salary.value));
    get('count-value').textContent = `${teamSize} ${teamSize === 1 ? 'coordinator' : 'coordinators'}`;
    get('oncost-value').textContent = `${oncost.value}%`;
    get('allowance-note').textContent = `${oncost.value}%`;
    salary.setAttribute('aria-valuetext', money(Number(salary.value)) + ' per year');
    count.setAttribute('aria-valuetext', get('count-value').textContent);
    oncost.setAttribute('aria-valuetext', oncost.value + ' percent');
    for (const input of [salary, count, oncost]) {
      const progress = (Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min)) * 100;
      input.style.setProperty('--range-progress', progress + '%');
    }
    get('results-heading').textContent = `Monthly costs for ${teamSize === 1 ? 'one coordinator' : teamSize + ' coordinators'}`;
    get('uk-month').firstChild.textContent = money(annualUK / 12);
    get('uk-year').textContent = money(annualUK) + ' / year';
    get('springs-month').firstChild.textContent = money(monthlySprings);
    get('springs-year').textContent = money(annualSprings) + ' / year';
    const biggest = Math.max(annualUK, annualSprings);
    get('uk-bar').style.setProperty('--cost-width', (annualUK / biggest * 100) + '%');
    get('springs-bar').style.setProperty('--cost-width', (annualSprings / biggest * 100) + '%');
    const baseSalary = Number(salary.value) * teamSize;
    get('breakdown').textContent = `${money(baseSalary)} salary + ${money(annualUK - baseSalary)} employer-cost allowance per year.`;
    get('annual-label').textContent = difference === 0 ? 'No estimated cost difference' : saving ? 'Estimated annual savings' : 'Estimated additional annual cost';
    get('annual').textContent = money(Math.abs(difference));
    get('month').textContent = money(Math.abs(difference) / 12);
    get('month-label').textContent = saving ? 'saved per month' : 'additional cost per month';
    get('percent').textContent = difference === 0 ? 'Same estimated ongoing cost' : `${Math.round(Math.abs(difference) / annualUK * 100)}% ${saving ? 'lower' : 'higher'} ongoing cost`;
    clearTimeout(announcement);
    if (announce) announcement = setTimeout(() => {
      get('announcement').textContent = `For ${get('count-value').textContent}: estimated UK cost ${money(annualUK / 12)} per month. Springs cost ${money(monthlySprings)} per month. ${get('annual-label').textContent}: ${money(Math.abs(difference))}.`;
    }, 350);
  }
  calculator.addEventListener('input', () => render());
  render(false);
  addEventListener('pageshow', event => {
    if (!event.persisted) { salary.value = '32000'; render(false); }
  });
})();

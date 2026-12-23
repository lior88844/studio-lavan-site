/* The letter on the Contact page. It is emailed to us by web3forms.com (the key is LETTER_KEY in _build/build.py) and the visitor stays on the page.
   With no key it opens the visitor's own email with the letter written. If sending fails, nothing they wrote is lost. Lior throws her plane as it goes. */
(() => {
  const form = document.querySelector('.letter');
  if (!form) return;
  const { to, key } = form.dataset, after = form.querySelector('.l-after'), copy = form.querySelector('.l-copy'), send = form.querySelector('[type="submit"]');
  const val = (n) => form.elements[n].value.trim().replace(/[.,\s]+$/, '');
  const letter = () => {
    const from = val('company'), what = val('what'), why = val('why'), when = val('when'), ps = form.elements.ps.value.trim();
    return `Hi Lior and Arnon,\n\nI’m ${val('name')}${from ? ` from ${from}` : ''}.\nMy email is ${val('email')}.`
      + (what || why || when ? `\nWe need ${what || 'something'}${why ? ` for ${why}` : ''}${when ? `, by ${when}` : ''}.` : '')
      + (ps ? `\n\nP.S. ${ps}` : '') + '\n';
  };
  const say = (text, offerCopy) => { after.firstElementChild.textContent = text; copy.hidden = !offerCopy; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches && !document.documentElement.classList.contains('moves');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const post = async (subject) => {
    const stop = new AbortController(), late = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, subject, from_name: 'Studio Lavan website', name: val('name'), email: val('email'), message: letter(), botcheck: form.elements.botcheck.checked }),
      });
      return r.ok && (await r.json()).success === true;
    } catch { return false; } finally { clearTimeout(late); }
  };
  let busy = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    busy = true; send.setAttribute('aria-disabled', 'true'); say('');
    const from = val('company'), subject = `A letter from ${val('name')}${from ? `, ${from}` : ''}`, back = val('email');
    const scene = document.querySelector('[data-scene="lior-plane"]');
    if (scene && scene.heroAnimation) scene.heroAnimation.seek(0);
    form.classList.remove('is-sent');
    void form.offsetWidth;                      // so the plane flies again the second time
    form.classList.add('is-sent');
    if (key) {
      send.textContent = 'Sending';
      const [sent] = await Promise.all([post(subject), wait(calm ? 0 : 1100)]);
      if (sent) { form.reset(); say(`Got it. We’ll write back to ${back} within 2 days.`); }
      else say(`It didn’t go through. Try again, or copy the letter and send it to ${to}.`, true);
    } else {
      await wait(calm ? 0 : 1100);
      say(`Your email should be open with the letter in it. If not, copy it and send it to ${to}.`, true);
      location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(letter())}`;
    }
    send.textContent = 'Send'; send.removeAttribute('aria-disabled'); busy = false;
  });
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(letter()); copy.textContent = 'Copied'; } catch { copy.textContent = 'Could not copy'; }
    setTimeout(() => { copy.textContent = 'Copy the letter'; }, 2500);
  });
})();

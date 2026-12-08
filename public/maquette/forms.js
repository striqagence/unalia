/* Envoi des formulaires du site vers la collection « Demandes reçues ».
   Progressive enhancement : si JS est absent, la maquette reste inchangée. */
(function () {
  var f = document.getElementById('cform')
  if (!f) return
  var nx = document.getElementById('cnext')
  var steps = f.querySelectorAll('.cst')
  var last = steps[steps.length - 1]

  function get(n) {
    var e = f.querySelector('[name="' + n + '"]')
    return e ? String(e.value || '').trim() : ''
  }
  function subject() {
    var r = f.querySelector('input[name="s"]:checked')
    if (!r || !r.closest) return ''
    var s = r.closest('label').querySelector('span')
    return s ? s.textContent.trim() : ''
  }
  function done(ok) {
    f.style.display = 'none'
    var m = document.createElement('div')
    m.innerHTML = ok
      ? '<div class="nl-ok" style="padding:24px 28px">Merci ! Votre demande a bien été envoyée. Le référent du groupe le plus proche vous recontacte rapidement.</div>'
      : '<div class="nl-ok" style="padding:24px 28px">Une erreur est survenue à l’envoi. Merci de réessayer dans un instant.</div>'
    f.parentNode.insertBefore(m.firstChild, f)
  }

  nx.addEventListener('click', function () {
    if (!last.classList.contains('on')) return // pas encore à la dernière étape
    var consent = f.querySelector('[name="consent"]')
    if (consent && !consent.checked) {
      consent.focus()
      return
    }
    var name = get('name'),
      email = get('email')
    if (!name || !email) return

    var extra = []
    if (get('sector')) extra.push('Secteur : ' + get('sector'))
    var hc = f.querySelector('[name="headcount"]')
    if (hc && hc.value) extra.push('Effectif : ' + hc.value)
    if (get('role')) extra.push('Fonction : ' + get('role'))
    var message = get('description')
    if (extra.length) message += (message ? '\n\n' : '') + extra.join(' · ')

    nx.disabled = true
    fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'besoin',
        subject: subject(),
        name: name,
        email: email,
        phone: get('phone'),
        company: get('company'),
        city: get('city'),
        message: message,
        consent: true,
      }),
    })
      .then(function (r) {
        done(r.ok)
      })
      .catch(function () {
        nx.disabled = false
        done(false)
      })
  })
})()

/*
 * Contact form for the static (GitHub Pages) version of the site.
 * There is no server to store messages, so the form opens the visitor's
 * email app with the message already addressed to Alejandro.
 */
(function () {
	var TO = 'alejandromshimano@gmail.com';

	function init() {
		var form = document.querySelector('.js-static-form');
		if (!form) {
			return;
		}
		var wrap = form.closest('.cta-form');
		var fields = wrap && wrap.querySelector('.cta-form__fields');
		var success = wrap && wrap.querySelector('.cta-form__success');

		if (success) {
			success.innerHTML =
				'<h2><span>Almost there!</span> <br>Check your email app.</h2>' +
				'<p>Your message is ready to send from your own email. Just press send.</p>' +
				'<p>If nothing opened, email me directly at <a href="mailto:' + TO + '" style="text-decoration:underline">' + TO + '</a>.</p>';
		}

		function val(id) {
			var el = form.querySelector('#' + id);
			return el ? el.value.trim() : '';
		}

		function showError(msg) {
			var box = form.querySelector('.cta-form__error');
			if (!box) {
				box = document.createElement('div');
				box.className = 'cta-form__error wide-field mt-4';
				box.style.color = '#ffb4b4';
				box.setAttribute('role', 'alert');
				form.appendChild(box);
			}
			box.textContent = msg;
		}

		form.addEventListener('submit', function (e) {
			e.preventDefault();
			var first = val('f-first'), last = val('f-last'), email = val('f-email'),
				company = val('f-company'), message = val('f-message');
			var consent = form.querySelector('#cm-privacy-email');

			if (!first || !last || !email || !message) {
				showError('Please fill in all the mandatory fields.');
				return;
			}
			if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
				showError('Please enter a valid email address.');
				return;
			}
			if (consent && !consent.checked) {
				showError('Please tick the consent box so I can reply.');
				return;
			}

			var name = first + ' ' + last;
			var body = message + '\n\n— ' + name + '\n' + email + (company ? '\n' + company : '');
			var href = 'mailto:' + TO +
				'?subject=' + encodeURIComponent('Website message from ' + name) +
				'&body=' + encodeURIComponent(body);

			window.location.href = href;

			if (fields && success) {
				fields.style.display = 'none';
				success.style.display = '';
				success.removeAttribute('aria-hidden');
				success.focus();
			}
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();

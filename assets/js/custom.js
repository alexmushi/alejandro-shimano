/*
 * Projects slider fix.
 *
 * The template stretches the projects slider to the full viewport width and
 * pads it with offsets so the cards line up with the content column. On wide
 * screens (about 2000px and up) every card then fits on screen, so Swiper
 * locks the slider and the arrows do nothing.
 *
 * Here the slider is measured against the content column instead (see
 * .agenda-swiper in custom.css). Cards still overflow visibly to the right,
 * as in the design, but the slider always has a card to move to.
 * Rewind wraps from the last card to the first, so both arrows always respond.
 */
(function () {
	function pinZero(params, key) {
		try {
			Object.defineProperty(params, key, {
				configurable: true,
				get: function () { return 0; },
				set: function () {}
			});
		} catch (e) {
			params[key] = 0;
		}
	}

	function enhance(el) {
		var s = el && el.swiper;
		if (!s) {
			return false;
		}
		if (s.__shimanoFixed) {
			return true;
		}
		s.__shimanoFixed = true;

		// The template's resize handler keeps writing these offsets; ignore them.
		pinZero(s.params, 'slidesOffsetBefore');
		pinZero(s.params, 'slidesOffsetAfter');
		el.classList.add('is-contained');

		if (!s.params.loop) {
			s.params.rewind = true;
		}
		s.update();
		s.slideTo(0, 0);
		if (s.navigation && s.navigation.update) {
			s.navigation.update();
		}
		return true;
	}

	function run(tries) {
		var pending = false;
		document.querySelectorAll('.agenda-swiper').forEach(function (el) {
			if (!enhance(el)) {
				pending = true;
			}
		});
		if (pending && tries < 50) {
			setTimeout(function () { run(tries + 1); }, 100);
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', function () { run(0); });
	} else {
		run(0);
	}
	window.addEventListener('load', function () { run(0); });
})();

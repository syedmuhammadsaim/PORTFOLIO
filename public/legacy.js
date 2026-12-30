    (function() {
      'use strict';

      /* ============================================================
         WHATSAPP NUMBER SETTING
         ============================================================ */
      const WHATSAPP_NUMBER = '923378034564';

      /* ---------- INTRO ANIMATION ---------- */
      const introEl = document.getElementById('intro');
      const introReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const introAlreadyPlayed = (function() { try { return sessionStorage.getItem('introPlayed') === '1'; } catch (e) { return false; } })();
      if (introEl && introAlreadyPlayed) {
        introEl.remove();
      } else if (introEl && !introReduced) {
        try { sessionStorage.setItem('introPlayed', '1'); } catch (e) {}
        document.documentElement.style.overflow = 'hidden';
        setTimeout(function() { document.documentElement.style.overflow = ''; }, 1500);
        setTimeout(function() { if (introEl.parentNode) introEl.remove(); }, 2700);
      } else if (introEl) {
        try { sessionStorage.setItem('introPlayed', '1'); } catch (e) {}
        introEl.remove();
      }

      /* ---------- NAVBAR SCROLL EFFECT ---------- */
      const navbar = document.getElementById('mainNavbar');
      function handleNavbarScroll() {
        if (window.scrollY > 40) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
      }
      window.addEventListener('scroll', handleNavbarScroll, { passive: true });
      handleNavbarScroll();

      /* ---------- TYPED TEXT ANIMATION ---------- */
      const typedElement = document.getElementById('typedText');
      const phrases = ['Full Stack Developer', 'AI Developer', 'Problem Solver', 'Software Developer'];
      let phraseIndex = 0, charIndex = 0, isDeleting = false;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      function typeEffect() {
        if (prefersReducedMotion) {
          typedElement.textContent = phrases[0];
          return;
        }
        const currentPhrase = phrases[phraseIndex];
        if (isDeleting) {
          typedElement.textContent = currentPhrase.substring(0, charIndex - 1);
          charIndex--;
        } else {
          typedElement.textContent = currentPhrase.substring(0, charIndex + 1);
          charIndex++;
        }
        if (!isDeleting && charIndex === currentPhrase.length) {
          isDeleting = true;
          setTimeout(typeEffect, 1800);
          return;
        }
        if (isDeleting && charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(typeEffect, 300);
          return;
        }
        setTimeout(typeEffect, isDeleting ? 45 : 90);
      }
      typeEffect();

      /* ---------- SCROLL REVEAL ---------- */
      const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger');
      if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const revealObserver = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
              revealObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        revealElements.forEach(function(el) { revealObserver.observe(el); });
      } else {
        revealElements.forEach(function(el) { el.classList.add('active'); });
      }

      /* ---------- BACK TO TOP ---------- */
      const backToTop = document.getElementById('backToTop');
      window.addEventListener('scroll', function() {
        if (window.scrollY > 420) backToTop.classList.add('show');
        else backToTop.classList.remove('show');
      }, { passive: true });
      backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      /* ---------- SMOOTH SCROLL ---------- */
      document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
          const href = this.getAttribute('href');
          if (href === '#' || href.length < 2) return;
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            const navCollapse = document.getElementById('navMenu');
            if (navCollapse && navCollapse.classList.contains('show')) {
              const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
              if (bsCollapse) bsCollapse.hide();
            }
            // Don't auto-scroll if the target is already at the top.
            if (Math.abs(target.getBoundingClientRect().top) < 8) return;
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      /* ---------- CONTACT FORM -> DIRECT WHATSAPP ---------- */
      const form = document.getElementById('contactForm');
      const feedback = document.getElementById('formFeedback');
      const emailRegex = /^\S+@\S+\.\S+$/;

      form.addEventListener('submit', function(e) {
        e.preventDefault();
        let valid = true;
        const fields = ['name', 'email', 'subject', 'message'];
        fields.forEach(function(id) {
          const input = document.getElementById(id);
          const value = input.value.trim();
          let fieldValid = value.length > 0;
          if (id === 'email') fieldValid = emailRegex.test(value);
          if (!fieldValid) {
            input.classList.add('is-invalid');
            valid = false;
          } else {
            input.classList.remove('is-invalid');
          }
        });

        if (valid) {
          const name = document.getElementById('name').value.trim();
          const email = document.getElementById('email').value.trim();
          const subject = document.getElementById('subject').value.trim();
          const message = document.getElementById('message').value.trim();

          const whatsappText =
            `*New Portfolio Message*%0A%0A` +
            `*Name:* ${encodeURIComponent(name)}%0A` +
            `*Email:* ${encodeURIComponent(email)}%0A` +
            `*Subject:* ${encodeURIComponent(subject)}%0A` +
            `*Message:* ${encodeURIComponent(message)}`;

          const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;

          feedback.innerHTML = '<span class="text-emerald"><i class="bi bi-whatsapp me-1"></i>Opening WhatsApp with your message...</span>';

          window.open(whatsappURL, '_blank');
          form.reset();
        } else {
          feedback.innerHTML = '<span style="color:#b45309;">Please fill all fields correctly.</span>';
        }
      });

      ['name', 'email', 'subject', 'message'].forEach(function(id) {
        document.getElementById(id).addEventListener('input', function() {
          this.classList.remove('is-invalid');
        });
      });

      /* ---------- DRAGGABLE ID CARD WITH ROPE (SNAPS BACK) ---------- */
      const idCard = document.querySelector('.id-card');
      if (idCard) {
        let dragging = false;
        let activePointer = null;
        let startX = 0, startY = 0;
        let curX = 0, curY = 0;
        let snapTimer = null;
        let releasedAt = 0;

        /* Rope that ties the card to its home spot while it is moved */
        const heroVisual = idCard.closest('.hero-visual');
        const lanyard = idCard.querySelector('.id-lanyard');
        const rope = document.getElementById('idRope');
        const ropeStrap = document.getElementById('idRopeStrap');
        const ropeStitch = document.getElementById('idRopeStitch');
        let ropeRaf = null;
        let ropeHideTimer = null;

        function drawRope(allowShow) {
          if (!rope || !heroVisual || !lanyard) return 0;
          const vr = heroVisual.getBoundingClientRect();
          const lr = lanyard.getBoundingClientRect();
          // Home anchor = top centre of the card at its resting place
          const ax = idCard.offsetLeft + idCard.offsetWidth / 2;
          const ay = idCard.offsetTop + 31;
          // Moving end = centre of the lanyard pill on the card
          const bx = lr.left + lr.width / 2 - vr.left;
          const by = lr.top + lr.height / 2 - vr.top;
          const dx = bx - ax, dy = by - ay;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (allowShow && dist > 6) {
            // One clean strap from the home point to the lanyard; it never coils.
            const bow = Math.min(18, dist * 0.14);
            const nx = dist ? -dy / dist : 0;
            const ny = dist ? dx / dist : 0;
            const cx = (ax + bx) / 2 + nx * bow;
            const cy = (ay + by) / 2 + ny * bow;
            const d = 'M ' + ax.toFixed(1) + ' ' + ay.toFixed(1) +
              ' Q ' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
              ' ' + bx.toFixed(1) + ' ' + by.toFixed(1);
            ropeStrap.setAttribute('d', d);
            ropeStitch.setAttribute('d', d);
            rope.classList.add('show');
          } else {
            rope.classList.remove('show');
          }
          return dist;
        }

        function runRopeLoop() {
          if (ropeRaf) return;
          function step() {
            const dist = drawRope(true);
            const stillFlying = !dragging && releasedAt && (performance.now() - releasedAt < 900) && dist > 4;
            if (dragging || stillFlying) {
              ropeRaf = requestAnimationFrame(step);
            } else {
              ropeRaf = null;
              drawRope(false);
            }
          }
          ropeRaf = requestAnimationFrame(step);
        }

        function renderCard() {
          const rotation = Math.max(-16, Math.min(16, curX * 0.06));
          idCard.style.transform =
            'translate3d(' + curX.toFixed(1) + 'px, ' + curY.toFixed(1) + 'px, 0) ' +
            'rotate(' + rotation.toFixed(2) + 'deg) scale(1.02)';
          drawRope(true);
        }

        function finishDrag(e) {
          if (!dragging) return;
          if (e && activePointer !== null && e.pointerId !== undefined && e.pointerId !== activePointer) return;
          dragging = false;
          releasedAt = performance.now();
          if (activePointer !== null) {
            try { idCard.releasePointerCapture(activePointer); } catch (err) {}
          }
          activePointer = null;
          idCard.classList.remove('dragging');
          idCard.classList.remove('snapping');
          // Restart the spring transition, then clear the inline transform so the card goes home.
          void idCard.offsetWidth;
          idCard.classList.add('snapping');
          idCard.style.transform = '';
          runRopeLoop();
          window.clearTimeout(snapTimer);
          snapTimer = window.setTimeout(function() {
            idCard.classList.remove('snapping');
          }, 900);
          // Safety fallback: hide the rope after the card has settled
          window.clearTimeout(ropeHideTimer);
          ropeHideTimer = window.setTimeout(function() {
            if (!dragging && rope) {
              rope.classList.remove('show');
              if (ropeRaf) { cancelAnimationFrame(ropeRaf); ropeRaf = null; }
            }
          }, 950);
        }

        idCard.addEventListener('pointerdown', function(e) {
          if (dragging) return;
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          dragging = true;
          activePointer = e.pointerId;
          startX = e.clientX;
          startY = e.clientY;
          curX = 0;
          curY = 0;
          releasedAt = 0;
          window.clearTimeout(snapTimer);
          window.clearTimeout(ropeHideTimer);
          idCard.classList.remove('snapping');
          idCard.classList.add('dragging');
          try { idCard.setPointerCapture(e.pointerId); } catch (err) {}
          runRopeLoop();
          e.preventDefault();
        });

        idCard.addEventListener('pointermove', function(e) {
          if (!dragging || e.pointerId !== activePointer) return;
          let dx = e.clientX - startX;
          let dy = e.clientY - startY;
          const limit = Math.max(80, Math.min(window.innerWidth, window.innerHeight) * 0.36);
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > limit) {
            const ratio = limit / distance;
            dx *= ratio;
            dy *= ratio;
          }
          curX = dx;
          curY = dy;
          renderCard();
        });

        idCard.addEventListener('pointerup', finishDrag);
        idCard.addEventListener('pointercancel', finishDrag);
        idCard.addEventListener('lostpointercapture', finishDrag);
        idCard.querySelectorAll('img').forEach(function(img) {
          img.addEventListener('dragstart', function(e) { e.preventDefault(); });
        });
      }

      /* ---------- COPY EMAIL ---------- */
      document.querySelectorAll('.ci-copy').forEach(function(btn) {
        let copyTimer = null;
        btn.addEventListener('click', function() {
          const text = btn.getAttribute('data-copy');
          const icon = btn.querySelector('i');
          function showCopied() {
            icon.className = 'bi bi-check2';
            btn.classList.add('copied');
            clearTimeout(copyTimer);
            copyTimer = setTimeout(function() {
              icon.className = 'bi bi-copy';
              btn.classList.remove('copied');
            }, 1600);
          }
          function fallbackCopy() {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (e) {}
            ta.remove();
            showCopied();
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(showCopied).catch(fallbackCopy);
          } else {
            fallbackCopy();
          }
        });
      });

      /* ---------- FOOTER YEAR ---------- */
      document.getElementById('year').textContent = new Date().getFullYear();

      /* ---------- PWA INSTALL APP (real desktop app) ---------- */
      (function() {
        var deferredPrompt = null;
        var btn = document.getElementById('installAppBtn');
        if (!btn) return;
        window.addEventListener('beforeinstallprompt', function (e) {
          e.preventDefault();
          deferredPrompt = e;
          btn.style.display = 'inline-flex';
        });
        btn.addEventListener('click', async function () {
          if (!deferredPrompt) return;
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
          deferredPrompt = null;
          btn.style.display = 'none';
        });
        window.addEventListener('appinstalled', function () {
          deferredPrompt = null;
          btn.style.display = 'none';
        });
      })();

    })();

// Lightweight scroll effects: reveal-on-scroll and global parallax handling
export function initScrollEffects() {
  if (typeof window === 'undefined') return;

  // Reveal on scroll / mask-inner
  const revealSelector = '.reveal-on-scroll, .mask-inner';
  const revealEls = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target as HTMLElement;
      if (entry.isIntersecting) {
        // Add the reveal class when the element first becomes visible.
        // Do NOT remove the class when it leaves the viewport so that
        // animations don't replay when the user scrolls back up.
        el.classList.add('in');

        // We can stop observing this element once it's been revealed to
        // avoid unnecessary work and prevent re-triggering the reveal.
        try {
          io.unobserve(el);
        } catch (e) {
          // ignore if unobserve fails for some reason
        }
      }
      // intentionally do nothing when entry.isIntersecting === false
    });
  }, { threshold: 0.12 });

  revealEls.forEach((el) => io.observe(el));

  // Smart defaults: if the markup doesn't include reveal classes, add them
  // to main content that appears after the hero so we don't change source files.
  const enhanceMainChildren = () => {
    try {
      const mainChildren = Array.from(document.querySelectorAll<HTMLElement>('main > *')) as HTMLElement[];
      mainChildren.forEach((child, idx) => {
        // skip hero (we want animations to START under the hero area)
        if (child.id === 'hero') return;

        // add gentle reveal to each block if not present
        if (!child.classList.contains('reveal-on-scroll')) {
          child.classList.add('reveal-on-scroll');
          io.observe(child);
        }

        // animate the main heading inside the section (fade & slide up)
        const heading = child.querySelector<HTMLElement>('h1, h2, .font-display');
        if (heading && !heading.classList.contains('fade-slide-up')) {
          heading.classList.add('fade-slide-up');
          io.observe(heading);
        }

        // Apply a light parallax to large images inside the section (subtle, varied by index)
        const imgs = Array.from(child.querySelectorAll<HTMLImageElement>('img.object-cover'));
        imgs.forEach((img) => {
          // if image is inside a framed container (border-*) prefer to parallax the frame
          const frameAncestor = img.closest<HTMLElement>('[class*="border-"]');

          if (frameAncestor) {
            // apply parallax to frame if neither has explicit setting
            if (!frameAncestor.dataset.parallax && !img.dataset.parallax) {
              const base = 0.04;
              const variance = (idx % 3) * 0.01;
              frameAncestor.dataset.parallax = String(base + variance);
              frameAncestor.classList.add('parallax-image');
              // ensure the inner image does not get its own parallax/transform so
              // it visually stays locked to the frame (avoids unwanted separation)
              try {
                delete img.dataset.parallax;
                img.classList.remove('parallax-image');
                img.style.transform = '';
              } catch (e) {
                // ignore if read-only or unsupported
              }
            }
          } else {
            // don't override explicit author-provided settings on the image
            if (!img.dataset.parallax) {
              const base = 0.04; // subtle base speed
              const variance = (idx % 3) * 0.01; // 0, .01, .02
              img.dataset.parallax = String(base + variance);
              // mark for parallax style tweaks
              img.classList.add('parallax-image');
            }
          }
        });
      });
    } catch (e) {
      // defensive: if DOM structure is unexpected, ignore and continue
      // (we already observe any explicitly marked reveal elements)
    }
  };

  // run once now for elements present at load
  enhanceMainChildren();

  // Also watch for newly inserted content (e.g. navigating to About Me view)
  const mo = new MutationObserver((mutations) => {
    let added = false;
    for (const m of mutations) {
      if (m.addedNodes && m.addedNodes.length) {
        added = true;
        break;
      }
    }
    if (added) enhanceMainChildren();
  });
  mo.observe(document.body, { childList: true, subtree: true });

  // Global parallax for any element with data-parallax
  let rafId: number | null = null;
  const parallaxEls = () => Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));

  const updateParallax = () => {
    const els = parallaxEls();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    els.forEach((el) => {
      const speed = Number(el.dataset.parallax || '0');
      const rect = el.getBoundingClientRect();
      const translate = Math.round(-rect.top * speed);
      el.style.transform = `translateY(${translate}px)`;
    });
    rafId = null;
  };

  const onScroll = () => {
    if (rafId) return;
    rafId = requestAnimationFrame(updateParallax);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  // initial
  updateParallax();

  // cleanup helper (not strictly necessary in SPA static apps)
  const cleanup = () => {
    io.disconnect();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (rafId) cancelAnimationFrame(rafId);
  };

  // try to cleanup on unload
  window.addEventListener('beforeunload', cleanup);
  return cleanup;
}

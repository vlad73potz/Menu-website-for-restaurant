(function () {
            const menu = document.querySelector('.menu');
            const links = Array.from(menu.querySelectorAll('a[href^="#"]'));
            const sections = [...new Set(links.map(a => a.getAttribute('href').slice(1)))]
                .map(id => document.getElementById(id))
                .filter(Boolean);

            let activeId = null;

            function updateActive() {
                // текущая секция — последняя, чей заголовок поднялся выше меню
                let current = sections[0];
                for (const s of sections) {
                    if (s.getBoundingClientRect().top <= 90) current = s;
                }
                if (!current || current.id === activeId) return;
                activeId = current.id;

                let activeLink = null;
                for (const a of links) {
                    const isActive = a.getAttribute('href') === '#' + activeId;
                    a.classList.toggle('active', isActive);
                    if (isActive && !activeLink) activeLink = a;
                }

                // подкручиваем меню по горизонтали, чтобы активная кнопка была видна
                if (activeLink) {
                    menu.scrollTo({
                        left: activeLink.offsetLeft - menu.clientWidth / 2 + activeLink.offsetWidth / 2,
                        behavior: 'smooth'
                    });
                }
            }

            let ticking = false;
            window.addEventListener('scroll', () => {
                if (ticking) return;
                ticking = true;
                requestAnimationFrame(() => {
                    updateActive();
                    ticking = false;
                });
            }, { passive: true });

            updateActive();
        })();
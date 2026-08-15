document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     CONFIGURAÇÃO DE CONTATO

     ALTERE SOMENTE ESTES 3 DADOS
     ========================================================= */

  const CONTACT = {

    whatsapp: '5511999999999',

    instagram:
      'https://www.instagram.com/teste/',

    email:
      'contato@petviva.com.br'

  };


  /* =========================================================
     WHATSAPP
     ========================================================= */

  const whatsappMessage =
    'Olá! Vim pelo site da PetViva e gostaria de mais informações sobre os serviços.';

  const whatsappUrl =
    `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;


  document
    .querySelectorAll('.whatsapp-link')
    .forEach(link => {

      link.href = whatsappUrl;

      link.target = '_blank';

      link.rel = 'noopener';

    });


  /* =========================================================
     INSTAGRAM
     ========================================================= */

  document
    .querySelectorAll('.instagram-link')
    .forEach(link => {

      link.href = CONTACT.instagram;

      link.target = '_blank';

      link.rel = 'noopener';

    });


  /* =========================================================
     E-MAIL
     ========================================================= */

  document
    .querySelectorAll('a[href^="mailto:"]')
    .forEach(link => {

      link.href =
        `mailto:${CONTACT.email}`;

      link.textContent =
        CONTACT.email;

    });


  /* =========================================================
     BOTÃO FLUTUANTE WHATSAPP
     ========================================================= */

  if (!document.querySelector('.whatsapp-float')) {

    const whatsappFloat =
      document.createElement('a');

    whatsappFloat.className =
      'whatsapp-float';

    whatsappFloat.href =
      whatsappUrl;

    whatsappFloat.target =
      '_blank';

    whatsappFloat.rel =
      'noopener';

    whatsappFloat.setAttribute(
      'aria-label',
      'Falar com a PetViva pelo WhatsApp'
    );

    whatsappFloat.textContent =
      'Falar no WhatsApp';

    document.body.appendChild(
      whatsappFloat
    );

  }


  /* =========================================================
     ANO AUTOMÁTICO
     ========================================================= */

  const anoEl =
    document.getElementById('anoAtual');

  if (anoEl) {

    anoEl.textContent =
      new Date().getFullYear();

  }


  /* =========================================================
     HEADER COM SOMBRA AO ROLAR
     ========================================================= */

  const header =
    document.querySelector('.site-header');

  if (header) {

    const onScroll = () => {

      header.classList.toggle(
        'scrolled',
        window.scrollY > 12
      );

    };

    onScroll();

    window.addEventListener(
      'scroll',
      onScroll,
      { passive: true }
    );

  }


  /* =========================================================
     MENU MOBILE
     ========================================================= */

  const navToggle =
    document.getElementById('navToggle');

  const mainNav =
    document.getElementById('mainNav');


  if (navToggle && mainNav) {

    navToggle.addEventListener(
      'click',
      () => {

        const isOpen =
          mainNav.classList.toggle('open');

        navToggle.setAttribute(
          'aria-expanded',
          String(isOpen)
        );

        navToggle.classList.toggle(
          'is-active',
          isOpen
        );

      }
    );


    mainNav
      .querySelectorAll('a')
      .forEach(link => {

        link.addEventListener(
          'click',
          () => {

            mainNav.classList.remove(
              'open'
            );

            navToggle.setAttribute(
              'aria-expanded',
              'false'
            );

            navToggle.classList.remove(
              'is-active'
            );

          }
        );

      });


    document.addEventListener(
      'click',
      event => {

        if (

          mainNav.classList.contains('open') &&

          !mainNav.contains(event.target) &&

          !navToggle.contains(event.target)

        ) {

          mainNav.classList.remove(
            'open'
          );

          navToggle.setAttribute(
            'aria-expanded',
            'false'
          );

          navToggle.classList.remove(
            'is-active'
          );

        }

      }
    );

  }


  /* =========================================================
     ANIMAÇÃO AO ENTRAR NA TELA
     ========================================================= */

  const revealEls =
    document.querySelectorAll(
      '[data-reveal]'
    );


  if (
    'IntersectionObserver' in window &&
    revealEls.length
  ) {

    const observer =
      new IntersectionObserver(

        entries => {

          entries.forEach(entry => {

            if (
              entry.isIntersecting
            ) {

              entry.target.classList.add(
                'is-visible'
              );

              observer.unobserve(
                entry.target
              );

            }

          });

        },

        {
          threshold: 0.12,

          rootMargin:
            '0px 0px -50px 0px'
        }

      );


    revealEls.forEach(
      element =>
        observer.observe(element)
    );

  }

  else {

    revealEls.forEach(
      element =>
        element.classList.add(
          'is-visible'
        )
    );

  }


  /* =========================================================
     SLIDER DE DEPOIMENTOS
     ========================================================= */

  const track =
    document.getElementById(
      'testiTrack'
    );

  const dotsWrap =
    document.getElementById(
      'testiDots'
    );


  if (track && dotsWrap) {

    const slides =
      Array.from(track.children);

    let current = 0;

    let timer = null;


    slides.forEach((_, index) => {

      const dot =
        document.createElement('button');

      dot.type = 'button';

      dot.setAttribute(
        'aria-label',
        `Ver depoimento ${index + 1}`
      );


      if (index === 0) {

        dot.classList.add(
          'active'
        );

      }


      dot.addEventListener(
        'click',
        () => goTo(index, true)
      );


      dotsWrap.appendChild(dot);

    });


    const dots =
      Array.from(
        dotsWrap.children
      );


    function goTo(
      index,
      userTriggered = false
    ) {

      current =
        (index + slides.length) %
        slides.length;


      track.style.transform =
        `translateX(-${current * 100}%)`;


      dots.forEach(
        (dot, index) => {

          dot.classList.toggle(
            'active',
            index === current
          );

        }
      );


      if (userTriggered) {

        restartAutoplay();

      }

    }


    function next() {

      goTo(current + 1);

    }


    function restartAutoplay() {

      if (timer) {

        clearInterval(timer);

      }


      timer =
        setInterval(
          next,
          6000
        );

    }


    restartAutoplay();


    document.addEventListener(
      'visibilitychange',
      () => {

        if (document.hidden) {

          if (timer) {

            clearInterval(timer);

          }

        }

        else {

          restartAutoplay();

        }

      }
    );

  }


  /* =========================================================
     ROLAGEM SUAVE
     ========================================================= */

  document
    .querySelectorAll(
      'a[href^="#"]'
    )
    .forEach(anchor => {

      anchor.addEventListener(
        'click',
        event => {

          const targetId =
            anchor.getAttribute(
              'href'
            );


          if (
            !targetId ||
            targetId === '#'
          ) {

            return;

          }


          const target =
            document.querySelector(
              targetId
            );


          if (target) {

            event.preventDefault();


            target.scrollIntoView({

              behavior: 'smooth',

              block: 'start'

            });

          }

        }
      );

    });

});

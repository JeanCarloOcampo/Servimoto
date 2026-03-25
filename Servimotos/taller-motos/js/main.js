document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if(hamburger && hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Trigger animations for elements already in viewport
    setTimeout(() => {
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            const rect = el.getBoundingClientRect();
            if(rect.top < window.innerHeight) {
                el.classList.add('is-visible');
            }
        });
    }, 100);

    // Validaciones de formularios (Mock, sin backend)
    
    // Formulario de Contacto
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Enviando...';
            btn.disabled = true;

            // Simular petición
            setTimeout(() => {
                alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1000);
        });
    }

    // Formulario de Citas (en agendar.html)
    const bookingForm = document.getElementById('bookingForm');
    if(bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Procesando cita...';
            btn.disabled = true;

            // Simular petición a un servidor
            setTimeout(() => {
                alert('¡Tu cita ha sido registrada con éxito en nuestro sistema local!\nTe enviaremos un WhatsApp o Correo para confirmar la disponibilidad real de ese horario.');
                bookingForm.reset();
                window.location.href = 'index.html'; // Redirigir al inicio formalmente
            }, 1500);
        });
        
        // Limitar la selección de fechas pasadas en el datepicker
        const inputFecha = document.getElementById('fecha');
        if(inputFecha) {
            const hoy = new Date();
            const dd = String(hoy.getDate()).padStart(2, '0');
            const mm = String(hoy.getMonth() + 1).padStart(2, '0'); // Enero es 0
            const yyyy = hoy.getFullYear();
            inputFecha.min = yyyy + '-' + mm + '-' + dd;
            
            inputFecha.addEventListener('change', function() {
                const fechaSeleccionada = new Date(this.value);
                const diaSemana = fechaSeleccionada.getUTCDay(); // 0 es Domingo
                
                if (diaSemana === 0) {
                    alert('Lo sentimos, los domingos nuestro taller se encuentra cerrado. Por favor elige otro día de la semana.');
                    this.value = '';
                }
            });
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
  // --- Background Particle Canvas ---
  const canvas = document.getElementById('background-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const maxParticles = 60;

    // Resize canvas
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle Class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
        this.color = Math.random() > 0.5 ? '#00e5ff' : '#00ff66';
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off walls
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    // Animation Loop
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid details slightly in canvas
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.02)';
      ctx.lineWidth = 1;
      
      // Update and draw particles
      particles.forEach((p, idx) => {
        p.update();
        p.draw();

        // Connect particles with faint lines
        for (let j = idx + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.strokeStyle = `rgba(0, 229, 255, ${0.15 - dist / 1000})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    }
    animate();
  }

  // --- Scroll Header Effect ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Hamburger Menu ---
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-item a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // --- Terminal Secure Form Simulation ---
  const form = document.getElementById('secure-intake-form');
  const consoleOutput = document.getElementById('console-output');
  const nameInput = document.getElementById('client-name');
  const emailInput = document.getElementById('client-email');
  const msgInput = document.getElementById('client-msg');

  // Detect language and setup localized strings
  const isSpanish = document.documentElement.lang === 'es';
  const i18n = {
    initHandshake: isSpanish ? 'Iniciando handshake seguro...' : 'Initializing secure handshake...',
    tunnelConfigured: isSpanish ? 'Túnel TLS 1.3 configurado. Operativo.' : 'TLS 1.3 tunnel configured. Operational.',
    identifyingClient: isSpanish ? 'Identificando firma de cliente...' : 'Identifying client signature...',
    identityBuffer: isSpanish ? 'Buffer de identidad de payload: ' : 'Payload identity buffer: ',
    validatingNode: isSpanish ? 'Validando nodo de enrutamiento de retorno...' : 'Validating return routing node...',
    nodeVerified: isSpanish ? 'Nodo de enrutamiento verificado. Handshake de registro MX...' : 'Routing node verified. MX record handshaking...',
    preparingContainer: isSpanish ? 'Preparando contenedor de mensajería central...' : 'Preparing core messaging container...',
    symmetricEncryption: isSpanish ? 'Encriptación simétrica activa en payload...' : 'Symmetric encryption active on payload...',
    transmittingButton: isSpanish ? 'TRANSMITIENDO...' : 'TRANSMITTING...',
    executingInjection: isSpanish ? 'Ejecutando inyección de paquete de envío...' : 'Executing submission packet injection...',
    encryptingRSA: isSpanish ? 'Encriptando datos con criptosistema RSA-4096...' : 'Encrypting data with RSA-4096 cryptosystem...',
    generatingToken: isSpanish ? 'Generando token seguro de un solo uso (HMAC-SHA256)...' : 'Generating secure one-time token (HMAC-SHA256)...',
    pushingData: isSpanish ? 'Enviando bloque de datos a clúster seguro firebase-auth...' : 'Pushing data block to firebase-auth secure cluster...',
    connectionOk: isSpanish ? 'CONEXIÓN OK. Payload desplegado con éxito.' : 'CONNECTION OK. Payload successfully deployed.',
    successTitle: isSpanish ? 'Conexión Segura Establecida' : 'Secure Connection Established',
    successBody: isSpanish 
      ? 'Tu consulta de alto nivel ha sido encriptada y enviada a nuestro nodo de defensa. Nos comunicaremos a través de canales seguros a la brevedad.'
      : 'Your high-level inquiry has been encrypted and sent to our defense node. We will contact you through secure channels shortly.'
  };

  function addConsoleLine(text, type = 'info') {
    if (!consoleOutput) return;
    const line = document.createElement('div');
    line.className = 'console-line';
    
    const prompt = document.createElement('span');
    prompt.className = 'console-prompt';
    prompt.textContent = type === 'secure' ? 'sys@defense:~$ ' : 'sys@network:~$ ';
    
    const content = document.createElement('span');
    content.textContent = text;
    if (type === 'success') content.style.color = '#00ff66';
    if (type === 'warn') content.style.color = '#ffcc00';
    if (type === 'error') content.style.color = '#ff3333';
    
    line.appendChild(prompt);
    line.appendChild(content);
    consoleOutput.appendChild(line);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }

  if (consoleOutput) {
    // Initial console lines
    setTimeout(() => addConsoleLine(i18n.initHandshake, 'info'), 500);
    setTimeout(() => addConsoleLine(i18n.tunnelConfigured, 'success'), 1200);
  }

  // Input listeners to update terminal
  if (nameInput) {
    nameInput.addEventListener('input', (e) => {
      if (e.target.value.length === 1) {
        addConsoleLine(i18n.identifyingClient, 'info');
      } else if (e.target.value.length % 8 === 0 && e.target.value.length > 0) {
        addConsoleLine(`${i18n.identityBuffer}${e.target.value.substring(0, 10)}...`, 'info');
      }
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', (e) => {
      if (e.target.value.length === 1) {
        addConsoleLine(i18n.validatingNode, 'info');
      } else if (e.target.value.includes('@') && !e.target.dataset.tagged) {
        addConsoleLine(i18n.nodeVerified, 'success');
        e.target.dataset.tagged = 'true';
      }
    });
  }

  if (msgInput) {
    msgInput.addEventListener('input', (e) => {
      if (e.target.value.length === 1) {
        addConsoleLine(i18n.preparingContainer, 'info');
      } else if (e.target.value.length % 15 === 0 && e.target.value.length > 0) {
        addConsoleLine(i18n.symmetricEncryption, 'secure');
      }
    });
  }

  // Form submit intercept
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = i18n.transmittingButton;
      }
      
      addConsoleLine(i18n.executingInjection, 'info');
      
      setTimeout(() => {
        addConsoleLine(i18n.encryptingRSA, 'secure');
      }, 800);

      setTimeout(() => {
        addConsoleLine(i18n.generatingToken, 'secure');
      }, 1600);

      setTimeout(() => {
        addConsoleLine(i18n.pushingData, 'info');
      }, 2400);

      setTimeout(() => {
        addConsoleLine(i18n.connectionOk, 'success');
        
        // Show success alert in HTML or modify form
        form.innerHTML = `
          <div style="background: rgba(0, 255, 102, 0.05); border: 1px solid var(--accent-green); padding: 30px; border-radius: var(--border-radius); text-align: center;">
            <svg style="width: 48px; height: 48px; fill: var(--accent-green); margin-bottom: 16px;" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <h3 style="font-family: var(--font-main); font-weight: 700; margin-bottom: 8px;">${i18n.successTitle}</h3>
            <p style="color: var(--text-muted); font-size: 0.95rem;">${i18n.successBody}</p>
          </div>
        `;
      }, 3200);
    });
  }
});

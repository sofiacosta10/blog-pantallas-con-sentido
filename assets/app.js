const navToggle = document.querySelector('.nav-toggle');
const topNav = document.querySelector('.top-nav');
if (navToggle && topNav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    topNav.classList.toggle('open');
  });
}

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(newsletterForm);
    const name = data.get('nombre');
    document.getElementById('newsletterMessage').textContent = `Gracias, ${name}. Tu suscripción quedó registrada de forma local en esta demo.`;
    newsletterForm.reset();
  });
}

const filterButtons = document.querySelectorAll('.filter-btn');
const toolCards = document.querySelectorAll('.tool-card');
if (filterButtons.length) {
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      toolCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? 'flex' : 'none';
      });
    });
  });
}

const timeCalcForm = document.getElementById('timeCalcForm');
if (timeCalcForm) {
  timeCalcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const age = document.getElementById('ageGroup').value;
    const minutes = Number(document.getElementById('dailyMinutes').value || 0);
    const result = document.getElementById('calcResult');

    let guidance = '';
    if (age === '0-2') {
      guidance = minutes === 0
        ? 'Buen punto de partida: en esta etapa suele priorizarse el acompañamiento fuera de pantalla.'
        : 'En 0 a 2 años se recomienda mucha cautela. Prioriza videollamadas o usos muy breves y acompañados.';
    } else if (age === '3-5') {
      guidance = minutes <= 60
        ? 'El tiempo estimado parece moderado. Revisa calidad del contenido y presencia adulta.'
        : 'Puede ser útil revisar pausas, rutina de sueño y alternancia con juego físico y conversación.';
    } else if (age === '6-12') {
      guidance = minutes <= 120
        ? 'El uso parece razonable si incluye pausas, variedad de actividades y contenidos con propósito.'
        : 'Considera redistribuir tiempos y distinguir entre estudio, ocio, creación y consumo pasivo.';
    } else {
      guidance = minutes <= 180
        ? 'Conviene mantener acuerdos claros sobre descanso, sueño, redes y momentos sin pantalla.'
        : 'Puede ser una oportunidad para conversar sobre autocuidado digital, sueño y uso intencional.';
    }

    result.textContent = `Resultado orientativo: ${minutes} min/día para el grupo ${age}. ${guidance}`;
  });
}

const quizContainer = document.getElementById('quizContainer');
if (quizContainer) {
  const questions = [
    {
      question: '1. ¿En casa existen horarios definidos para el uso de pantallas?',
      options: [
        { text: 'Sí, de forma clara y consistente', score: 0 },
        { text: 'A veces, pero se negocia sobre la marcha', score: 1 },
        { text: 'No, depende del día', score: 2 }
      ]
    },
    {
      question: '2. ¿Con qué frecuencia un adulto acompaña o conversa sobre lo que se ve?',
      options: [
        { text: 'Con frecuencia', score: 0 },
        { text: 'Solo en algunos momentos', score: 1 },
        { text: 'Casi nunca', score: 2 }
      ]
    },
    {
      question: '3. ¿Cómo suele terminar el uso de pantallas?',
      options: [
        { text: 'Con anticipación y transición a otra actividad', score: 0 },
        { text: 'Con cierta resistencia', score: 1 },
        { text: 'Con conflicto frecuente', score: 2 }
      ]
    },
    {
      question: '4. ¿El uso de pantallas interfiere con sueño, comidas o tareas?',
      options: [
        { text: 'Rara vez', score: 0 },
        { text: 'A veces', score: 1 },
        { text: 'Con frecuencia', score: 2 }
      ]
    },
    {
      question: '5. ¿Se promueven pausas y movimiento durante el día?',
      options: [
        { text: 'Sí, de forma habitual', score: 0 },
        { text: 'Solo algunas veces', score: 1 },
        { text: 'No suele pasar', score: 2 }
      ]
    },
    {
      question: '6. ¿El contenido que se consume tiene una intención educativa o creativa?',
      options: [
        { text: 'Con frecuencia', score: 0 },
        { text: 'A veces', score: 1 },
        { text: 'Pocas veces', score: 2 }
      ]
    }
  ];

  let current = 0;
  const answers = new Array(questions.length).fill(null);

  const progressText = document.getElementById('progressText');
  const progressFill = document.getElementById('progressFill');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  function renderQuestion() {
    if (current >= questions.length) {
      const total = answers.reduce((sum, value) => sum + (value ?? 0), 0);
      let title = 'Uso equilibrado';
      let advice = 'Hay una buena base de mediación. Mantengan acuerdos claros, pausas y espacios de conversación.';
      if (total >= 4 && total <= 7) {
        title = 'Uso en ajuste';
        advice = 'Existen oportunidades concretas para mejorar rutinas, calidad de contenido y acompañamiento adulto.';
      } else if (total >= 8) {
        title = 'Uso con señales de sobrecarga';
        advice = 'Conviene simplificar acuerdos, reducir fricción y revisar sueño, pausas, contenido y momentos sin pantalla.';
      }
      quizContainer.innerHTML = `
        <div class="quiz-result fade-in">
          <span class="eyebrow">Resultado</span>
          <h2>${title}</h2>
          <p>${advice}</p>
          <h3>Consejo personalizado</h3>
          <p>Empiecen con un cambio pequeño esta semana: un momento sin pantallas al día, una pausa activa o una conversación sobre lo que se consume.</p>
          <a href="articulos.html" class="btn btn-primary">Ver recomendaciones</a>
        </div>
      `;
      progressText.textContent = 'Completado';
      progressFill.style.width = '100%';
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
      return;
    }

    const q = questions[current];
    quizContainer.innerHTML = `
      <div class="fade-in">
        <span class="eyebrow">Pregunta ${current + 1}</span>
        <h2>${q.question}</h2>
        <div class="options"></div>
      </div>
    `;

    const optionsBox = quizContainer.querySelector('.options');
    q.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiz-option';
      if (answers[current] === option.score) button.classList.add('selected');
      button.textContent = option.text;
      button.addEventListener('click', () => {
        answers[current] = option.score;
        optionsBox.querySelectorAll('.quiz-option').forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
      });
      optionsBox.appendChild(button);
    });

    progressText.textContent = `${current + 1} / ${questions.length}`;
    progressFill.style.width = `${((current + 1) / questions.length) * 100}%`;
    prevBtn.style.visibility = current === 0 ? 'hidden' : 'visible';
    nextBtn.textContent = current === questions.length - 1 ? 'Ver resultado' : 'Siguiente';
  }

  prevBtn.addEventListener('click', () => {
    if (current > 0) {
      current -= 1;
      renderQuestion();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (answers[current] === null) {
      alert('Selecciona una opción para continuar.');
      return;
    }
    current += 1;
    renderQuestion();
  });

  renderQuestion();
}

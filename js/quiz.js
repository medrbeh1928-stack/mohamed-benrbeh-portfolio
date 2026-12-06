// quiz.js — Quizz interactif HTML/CSS/JS/BI (12 questions) avec validation, score et correction complète

(function() {
  'use strict';

  const quizData = [
    {
      id: 'q1',
      question: 'Quelle balise HTML5 sémantique représente le contenu principal unique d’une page web ?',
      options: ['<main>', '<div class="main">', '<section>', '<aside>'],
      correct: 0,
      explanation: 'La balise <main> identifie le contenu dominant et unique du <body>.'
    },
    {
      id: 'q2',
      question: 'En HTML5, quelle balise est recommandée pour regrouper les liens de navigation principaux ?',
      options: ['<menu>', '<nav>', '<header>', '<link>'],
      correct: 1,
      explanation: '<nav> définit sémantiquement une section contenant des liens de navigation.'
    },
    {
      id: 'q3',
      question: 'Quelle propriété CSS permet de créer une mise en page en grille bidimensionnelle (lignes et colonnes) ?',
      options: ['display: flex', 'display: grid', 'position: relative', 'float: left'],
      correct: 1,
      explanation: 'CSS Grid (display: grid) gère simultanément les lignes et les colonnes.'
    },
    {
      id: 'q4',
      question: 'Quel attribut HTML relie explicitement une balise <label> à un champ <input> ?',
      options: ['name', 'for (correspondant à id)', 'type', 'placeholder'],
      correct: 1,
      explanation: 'L’attribut for="" du <label> doit correspondre à l’id="" du champ <input>.'
    },
    {
      id: 'q5',
      question: 'En JavaScript, quelle méthode sélectionne le premier élément correspondant à un sélecteur CSS ?',
      options: ['document.getElementsByTag()', 'document.querySelector()', 'document.select()', 'window.find()'],
      correct: 1,
      explanation: 'document.querySelector() retourne le premier nœud correspondant au sélecteur CSS.'
    },
    {
      id: 'q6',
      question: 'Quel mot-clé SQL permet de filtrer les résultats d’une requête selon une condition ?',
      options: ['ORDER BY', 'GROUP BY', 'WHERE', 'JOIN'],
      correct: 2,
      explanation: 'La clause WHERE filtre les lignes retournées par SELECT selon une condition logique.'
    },
    {
      id: 'q7',
      question: 'Dans le développement web, que signifie l’acronyme DOM ?',
      options: [
        'Data Object Management',
        'Document Object Model',
        'Dynamic Output Module',
        'Design Oriented Markup'
      ],
      correct: 1,
      explanation: 'Le Document Object Model représente la structure arborescente du document HTML en mémoire.'
    },
    {
      id: 'q8',
      question: 'Quel outil est utilisé pour le contrôle de version distribué du code source ?',
      options: ['WEKA', 'Git', 'Bootstrap', 'Apache'],
      correct: 1,
      explanation: 'Git est un système de gestion de versions distribué permettant de suivre l’historique du code.'
    },
    {
      id: 'q9',
      question: 'En Business Intelligence (BI), à quoi servent principalement les KPI ?',
      options: [
        'Compiler du code C#',
        'Mesurer la performance par rapport aux objectifs',
        'Créer des feuilles de style CSS',
        'Gérer les adresses IP'
      ],
      correct: 1,
      explanation: 'Un KPI (Key Performance Indicator) mesure l’atteinte d’un objectif métier.'
    },
    {
      id: 'q10',
      question: 'Quelle règle CSS permet d’adapter le design d’un site web selon la largeur de l’écran ?',
      options: ['@keyframes', '@media', '@import', '@font-face'],
      correct: 1,
      explanation: 'Les Media Queries (@media) appliquent des styles conditionnels selon la taille du viewport.'
    },
    {
      id: 'q11',
      question: 'Quelle méthode JavaScript permet d’empêcher l’envoi classique et le rechargement lors du submit d’un formulaire ?',
      options: ['event.stop()', 'event.preventDefault()', 'form.reset()', 'return true'],
      correct: 1,
      explanation: 'event.preventDefault() bloque le comportement par défaut du navigateur lors de la soumission.'
    },
    {
      id: 'q12',
      question: 'Parmi ces méthodologies, laquelle est une méthode agile de gestion de projet informatique ?',
      options: ['Scrum', 'HTML5', 'SQL', 'TCP/IP'],
      correct: 0,
      explanation: 'Scrum est un cadre de travail agile itératif et incrémental très utilisé en génie logiciel.'
    }
  ];

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function initQuiz() {
    const form = document.getElementById('quiz-form');
    const questionsContainer = document.getElementById('quiz-questions');
    const resultBox = document.getElementById('quiz-result');
    const scoreEl = document.getElementById('quiz-score');
    const mentionEl = document.getElementById('quiz-mention');
    const correctionList = document.getElementById('quiz-correction-list');
    const errorMsg = document.getElementById('quiz-error');
    const resetBtn = document.getElementById('quiz-reset');

    if (!form || !questionsContainer) return;

    function renderQuestions() {
      questionsContainer.innerHTML = '';
      quizData.forEach(function(item, index) {
        const card = document.createElement('article');
        card.className = 'quiz-question-card';
        card.id = 'card-' + item.id;

        const numLabel = (index + 1 < 10 ? '0' : '') + (index + 1);
        const optionsHTML = item.options.map(function(opt, optIdx) {
          const safeOpt = escapeHTML(opt);
          return (
            '<label class="quiz-option">' +
              '<input type="radio" name="' + item.id + '" value="' + optIdx + '" />' +
              '<span>' + safeOpt + '</span>' +
            '</label>'
          );
        }).join('');

        card.innerHTML =
          '<div class="quiz-q-header">' +
            '<span class="quiz-q-num">Q' + numLabel + '</span>' +
            '<h3 class="quiz-q-title">' + escapeHTML(item.question) + '</h3>' +
          '</div>' +
          '<div class="quiz-options">' + optionsHTML + '</div>';

        questionsContainer.appendChild(card);
      });
    }

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      if (errorMsg) errorMsg.style.display = 'none';

      let missingCount = 0;
      const userAnswers = [];

      quizData.forEach(function(item) {
        const card = document.getElementById('card-' + item.id);
        const selected = form.querySelector('input[name="' + item.id + '"]:checked');
        if (card) card.classList.remove('unanswered', 'is-correct', 'is-wrong');

        if (!selected) {
          missingCount++;
          if (card) card.classList.add('unanswered');
          userAnswers.push(null);
        } else {
          userAnswers.push(parseInt(selected.value, 10));
        }
      });

      if (missingCount > 0) {
        if (errorMsg) {
          errorMsg.textContent = 'Veuillez répondre à toutes les questions (' + missingCount + ' question(s) restante(s)).';
          errorMsg.className = 'form-status error';
          errorMsg.style.display = 'block';
        }
        return;
      }

      let score = 0;
      correctionList.innerHTML = '';

      quizData.forEach(function(item, index) {
        const userAns = userAnswers[index];
        const isCorrect = userAns === item.correct;
        const card = document.getElementById('card-' + item.id);

        if (isCorrect) {
          score++;
          if (card) card.classList.add('is-correct');
        } else {
          if (card) card.classList.add('is-wrong');
        }

        const safeCorrect = escapeHTML(item.options[item.correct]);
        const safeUser = escapeHTML(item.options[userAns]);

        const corrItem = document.createElement('div');
        corrItem.className = 'quiz-correction-item ' + (isCorrect ? 'correct' : 'wrong');
        corrItem.innerHTML =
          '<strong>Q' + (index + 1) + ' — ' + escapeHTML(item.question) + '</strong>' +
          '<p>' +
            (isCorrect
              ? '✓ Bonne réponse : <strong>' + safeCorrect + '</strong>'
              : '✗ Votre réponse : <strong>' + safeUser + '</strong> | Réponse correcte : <strong>' + safeCorrect + '</strong>') +
            '<br /><em>' + escapeHTML(item.explanation) + '</em>' +
          '</p>';

        correctionList.appendChild(corrItem);
      });

      const percent = Math.round((score / quizData.length) * 100);
      scoreEl.textContent = score + ' / ' + quizData.length + ' (' + percent + '%)';

      if (score >= 10) {
        mentionEl.textContent = 'Excellent ! Maîtrise solide du Développement Web & de la BI.';
      } else if (score >= 7) {
        mentionEl.textContent = 'Très bien ! Bonnes connaissances générales en informatique.';
      } else {
        mentionEl.textContent = 'Encourageant — consultez les corrections ci-dessous pour réviser.';
      }

      resultBox.classList.add('visible');
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function() {
        form.reset();
        if (errorMsg) errorMsg.style.display = 'none';
        resultBox.classList.remove('visible');
        correctionList.innerHTML = '';
        document.querySelectorAll('.quiz-question-card').forEach(function(card) {
          card.classList.remove('unanswered', 'is-correct', 'is-wrong');
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    renderQuestions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuiz);
  } else {
    initQuiz();
  }
})();

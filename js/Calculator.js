// Calculator page logic: keypad input, evaluation, delete, and the bonus message.
document.addEventListener('DOMContentLoaded', function () {
  var MAX_EQUATION = 32; // Keep the equation short so rapid input cannot freeze the page.
  var equation = ''; // records the equation in a variable
  var equationEl = document.querySelector('#equation');
  var answerEl = document.querySelector('#answer');
  var bonusEl = document.querySelector('#bonus');

  function showEquation() {
    if (equationEl) equationEl.textContent = equation;
  }

  function showAnswer(value) {
    if (answerEl) answerEl.textContent = String(value);
  }

  function appendToken(token) {
    if (!token || equation.length + token.length > MAX_EQUATION) return;
    if (!/^[0-9+\-*/]$/.test(token)) return;
    equation += token;
    showEquation();
  }

  var b_num = document.querySelectorAll('.number'); // buttons for numbers
  for (var p = 0; p < b_num.length; p++) {
    b_num[p].addEventListener('click', function () {
      appendToken(this.value);
    });
  }

  var b_extra = document.querySelectorAll('.extra'); // buttons for operators
  for (var q = 0; q < b_extra.length; q++) {
    b_extra[q].addEventListener('click', function () {
      var signs = this.value;
      if (signs === '+' || signs === '-' || signs === '*' || signs === '/') {
        appendToken(signs);
      }
    });
  }

  var enterBtn = document.querySelector('.enter');
  if (enterBtn) {
    enterBtn.addEventListener('click', function () {
      var error = 'no'; // to see if no errors
      var numbers = []; // stores numbers outside of the operators
      var ans = []; // answer
      var operators = []; // array for operators
      var num = []; // spare array for bedmas purposes
      var addsub = []; // spare array for bedmas purposes

      if (equation.length === 0) { // if there is nothing in the equation
        showAnswer('Error');
        error = 'yes';
      } else {
        var i = 0;
        while (i < equation.length) { // looping through the equation to extract NUMBERS
          var value = '';
          while (i < equation.length && equation[i] !== '+' && equation[i] !== '-' && equation[i] !== '*' && equation[i] !== '/') {
            value += equation[i];
            i++;
          }
          if (value !== '') numbers.push(parseInt(value, 10));
          i++;
        }

        var j = 0;
        if (error === 'no') {
          while (j < equation.length) { // go through equation to extract OPERATORS
            if (equation[j] === '+' || equation[j] === '-' || equation[j] === '*' || equation[j] === '/') {
              operators.push(equation[j]);
              if (j < equation.length - 1 && (equation[j + 1] === '-' || equation[j + 1] === '*' || equation[j + 1] === '/')) {
                showAnswer('Error');
                error = 'yes';
                break;
              }
              if (j === 0 && (equation[j] === '+' || equation[j] === '-' || equation[j] === '*' || equation[j] === '/')) {
                showAnswer('Error');
                error = 'yes';
                break;
              }
            }
            j++;
          }
        }

        var last = equation[equation.length - 1];
        if (last === '+' || last === '-' || last === '*' || last === '/') {
          showAnswer('Error');
          error = 'yes';
        }

        num = [numbers[0]];
        if (error === 'no') {
          for (var n = 0; n < operators.length; n++) {
            if (operators[n] === '*') {
              num[num.length - 1] *= numbers[n + 1];
            } else if (operators[n] === '/') {
              if (numbers[n + 1] === 0) {
                showAnswer('Error');
                error = 'yes';
                break;
              }
              num[num.length - 1] /= numbers[n + 1];
            } else {
              num.push(numbers[n + 1]);
              addsub.push(operators[n]);
            }
          }

          ans = num[0];
          for (var x = 0; x < addsub.length; x++) {
            if (addsub[x] === '+') ans += num[x + 1];
            else if (addsub[x] === '-') ans -= num[x + 1];
          }
        }

        if (error === 'no') {
          if (!isFinite(ans)) showAnswer('Error');
          else showAnswer(Math.round(ans * 1000) / 1000);
        } else {
          showAnswer('Error');
        }
      }
    });
  }

  var backspace = document.querySelector('#del');
  if (backspace) {
    backspace.addEventListener('click', function () {
      if (!equation.length) return;
      equation = equation.slice(0, -1);
      showEquation();
    });
  }

  var ok = document.querySelector('#ok'); // bonus print out
  if (ok && bonusEl) {
    ok.addEventListener('click', function () {
      bonusEl.textContent = 'This just exists. Made in 2024 :)';
    });
  }
});

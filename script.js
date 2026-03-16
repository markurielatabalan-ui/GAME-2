// Game state
let secretNumber;
let attempts = 0;
const MAX_ATTEMPTS = 7;
let minRange = 1;
let maxRange = 100;

/**
 * Start the game by generating secret number
 */
function startGame() {
    minRange = parseInt(document.getElementById('minRange').value) || 1;
    maxRange = parseInt(document.getElementById('maxRange').value) || 100;
    
    if (minRange >= maxRange) {
        alert('Minimum must be less than maximum!');
        return;
    }
    
    secretNumber = Math.floor(Math.random() * (maxRange - minRange + 1)) + minRange;
    attempts = 0;
    
    document.getElementById('rangeDisplay').textContent = `${minRange} - ${maxRange}`;
    document.getElementById('maxAttempts').textContent = MAX_ATTEMPTS;
    
    // Switch sections
    document.getElementById('rangeSection').classList.remove('active');
    document.getElementById('gameSection').classList.add('active');
    document.getElementById('hint').textContent = '';
    document.getElementById('attempts').textContent = attempts;
}

/**
 * Handle player guess
 */
function makeGuess() {
    const guessInput = document.getElementById('guessInput');
    const guess = parseInt(guessInput.value);
    
    if (isNaN(guess) || guess < minRange || guess > maxRange) {
        document.getElementById('hint').innerHTML = '<span style="color: red;">Please enter a valid number in range!</span>';
        return;
    }
    
    attempts++;
    document.getElementById('attempts').textContent = attempts;
    guessInput.value = '';
    
    if (guess === secretNumber) {
        showResult(true, attempts);
    } else if (attempts >= MAX_ATTEMPTS) {
        showResult(false, attempts);
    } else {
        const hint = guess < secretNumber ? 'Too low! Try higher.' : 'Too high! Try lower.';
        document.getElementById('hint').className = `hint ${guess < secretNumber ? 'too-low' : 'too-high'}`;
        document.getElementById('hint').textContent = hint;
    }
}

/**
 * Show game result
 */
function showResult(won, finalAttempts) {
    document.getElementById('gameSection').classList.remove('active');
    document.getElementById('resultSection').classList.add('active');
    
    const resultEl = document.getElementById('resultMessage');
    const secretEl = document.getElementById('secretNumberResult');
    secretEl.textContent = secretNumber;
    
    if (won) {
        resultEl.innerHTML = `<span class="correct">🎉 Congratulations!</span><br>You guessed it in ${finalAttempts} attempts!`;
    } else {
        resultEl.innerHTML = `<span class="game-over">💥 Game Over!</span><br>You ran out of attempts.`;
    }
}

/**
 * Reset game to range selection
 */
function resetGame() {
    document.getElementById('resultSection').classList.remove('active');
    document.getElementById('rangeSection').classList.add('active');
    document.getElementById('minRange').value = minRange;
    document.getElementById('maxRange').value = maxRange;
}

// Allow Enter key for guessing
document.getElementById('guessInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        makeGuess();
    }
});


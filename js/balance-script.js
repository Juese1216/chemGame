// 游戏状态变量
let currentMode = '';
let currentLevelType = '';
let currentQuestionIndex = 0;
let score = 0;
let player1Score = 0;
let player2Score = 0;
let currentPlayer = 1; // 1为玩家1，2为玩家2
let player1Questions = []; // 玩家1的题目索引
let player2Questions = []; // 玩家2的题目索引
let player1CurrentQuestion = 0; // 玩家1当前题目索引
let player2CurrentQuestion = 0; // 玩家2当前题目索引
let timer = 90;
let timerInterval = null;
let correctAnswers = 0;
let wrongAnswers = 0;
let streak = 0;
let maxStreak = 0;
let gameStarted = false;
let questionsAnswered = [];
let currentCoefficients = [];

// DOM元素
const modeSelection = document.getElementById('mode-selection');
const levelSelection = document.getElementById('level-selection');
const gameScreen = document.getElementById('game-screen');
const gameOver = document.getElementById('game-over');
const singlePlayerBtn = document.getElementById('single-player-btn');
const twoPlayerBtn = document.getElementById('two-player-btn');
const basicLevelBtn = document.getElementById('basic-level-btn');
const redoxLevelBtn = document.getElementById('redox-level-btn');
const ionLevelBtn = document.getElementById('ion-level-btn');
const submitBtn = document.getElementById('submit-btn');
const resetBtn = document.getElementById('reset-btn');
const hintBtn = document.getElementById('hint-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const backToMenuBtn = document.getElementById('back-to-menu-btn');
const equationDisplay = document.getElementById('equation-display');
const coefficientInputs = document.querySelector('.coefficient-inputs');
const timerElement = document.getElementById('timer');
const player1ScoreElement = document.getElementById('player1-score');
const player2ScoreElement = document.getElementById('player2-score');
const currentLevelTypeElement = document.getElementById('current-level-type');
const currentQuestionElement = document.getElementById('current-question');
const gameStatusElement = document.getElementById('game-status');
const currentPlayerElement = document.getElementById('current-player');
const finalScoreElement = document.getElementById('final-score');
const achievementElement = document.getElementById('achievement');
const explanationModal = document.getElementById('explanation-modal');
const explanationText = document.getElementById('explanation-text');
const closeExplanationBtn = document.getElementById('close-explanation-btn');

// 数字卡片和系数元素
let numberCards = document.querySelectorAll('.number-card');
let coefficientElements = [];
let inputElements = [];
let selectedCoefficientIndex = -1;

// 关闭解析
function closeExplanation() {
    explanationModal.classList.add('hidden');
    
    // 解析关闭后，处理游戏流程
    if (gameStarted) {
        if (currentMode === 'two') {
            // 先更新当前玩家的题目索引
            if (currentPlayer === 1) {
                player1CurrentQuestion++;
            } else {
                player2CurrentQuestion++;
            }
            
            // 切换玩家
            currentPlayer = currentPlayer === 1 ? 2 : 1;
            
            // 检查当前玩家是否完成了8题
            if ((currentPlayer === 1 && player1CurrentQuestion < 8) || 
                (currentPlayer === 2 && player2CurrentQuestion < 8)) {
                // 加载下一题
                loadQuestion();
                // 显示当前玩家信息
                currentPlayerElement.textContent = `当前玩家: 玩家${currentPlayer}`;
                currentPlayerElement.style.color = currentPlayer === 1 ? '#3498db' : '#e74c3c';
                startTimer();
            } else {
                // 游戏完成
                endGame();
            }
        } else {
            // 单人模式：加载下一题
            currentQuestionIndex++;
            if (currentQuestionIndex < 8) {
                loadQuestion();
                startTimer();
            } else {
                // 游戏完成
                endGame();
            }
        }
    }
}

// 事件监听器
singlePlayerBtn.addEventListener('click', startSinglePlayerGame);
twoPlayerBtn.addEventListener('click', startTwoPlayerGame);
basicLevelBtn.addEventListener('click', () => selectLevelType('basic'));
redoxLevelBtn.addEventListener('click', () => selectLevelType('redox'));
ionLevelBtn.addEventListener('click', () => selectLevelType('ion'));
submitBtn.addEventListener('click', checkAnswer);
resetBtn.addEventListener('click', resetCoefficients);
hintBtn.addEventListener('click', showHint);
playAgainBtn.addEventListener('click', playAgain);
backToMenuBtn.addEventListener('click', backToMenu);
closeExplanationBtn.addEventListener('click', closeExplanation);

// 虚拟键盘事件
const keys = document.querySelectorAll('.key');
keys.forEach(key => {
    key.addEventListener('click', () => {
        const value = key.getAttribute('data-value');
        
        if (selectedCoefficientIndex >= 0 && selectedCoefficientIndex < currentCoefficients.length) {
            currentCoefficients[selectedCoefficientIndex] = parseInt(value);
            updateCoefficientDisplay();
            updateInputFields();
            console.log('Key pressed:', value, 'at index:', selectedCoefficientIndex);
            
            // 自动跳转到下一个方框
            const nextIndex = selectedCoefficientIndex + 1;
            if (nextIndex < currentCoefficients.length) {
                selectCoefficient(nextIndex);
            }
        } else {
            console.log('Please select a coefficient first');
        }
    });
});

// 开始单人游戏
function startSinglePlayerGame() {
    currentMode = 'single';
    gameStarted = false;
    
    // 显示关卡类型选择界面
    modeSelection.classList.add('hidden');
    levelSelection.classList.remove('hidden');
    gameScreen.classList.add('hidden');
    gameOver.classList.add('hidden');
}

// 开始双人游戏
function startTwoPlayerGame() {
    currentMode = 'two';
    gameStarted = false;
    player1Score = 0;
    player2Score = 0;
    currentPlayer = 1; // 重置为玩家1开始
    player1Questions = []; // 重置玩家1的题目
    player2Questions = []; // 重置玩家2的题目
    player1CurrentQuestion = 0; // 重置玩家1当前题目索引
    player2CurrentQuestion = 0; // 重置玩家2当前题目索引
    
    // 显示关卡类型选择界面
    modeSelection.classList.add('hidden');
    levelSelection.classList.remove('hidden');
    gameScreen.classList.add('hidden');
    gameOver.classList.add('hidden');
    
    // 显示玩家2得分
    player2ScoreElement.classList.remove('hidden');
    player1ScoreElement.textContent = `玩家1得分: ${player1Score}`;
    player2ScoreElement.textContent = `玩家2得分: ${player2Score}`;
}

// 选择关卡类型
function selectLevelType(levelType) {
    currentLevelType = levelType;
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    questionsAnswered = [];
    gameStarted = true;
    currentPlayer = 1; // 重置为玩家1开始
    
    // 重置双人游戏变量
    if (currentMode === 'two') {
        player1Questions = []; // 重置玩家1的题目
        player2Questions = []; // 重置玩家2的题目
        player1CurrentQuestion = 0; // 重置玩家1当前题目索引
        player2CurrentQuestion = 0; // 重置玩家2当前题目索引
    }
    
    // 显示游戏界面
    levelSelection.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    
    // 更新关卡类型信息
    currentLevelTypeElement.textContent = `类型: ${balanceEquations[currentLevelType].name}`;
    
    // 重置计时器
    if (currentMode === 'single') {
        timer = 90;
    } else {
        timer = 30;
    }
    timerElement.textContent = timer;
    
    // 开始倒计时
    startTimer();
    
    // 加载题目
    loadQuestion();
}

// 开始倒计时
function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timer--;
        timerElement.textContent = timer;
        
        if (timer <= 0) {
            clearInterval(timerInterval);
            // 时间到了弹出解析，不计分
            const questions = balanceEquations[currentLevelType].questions;
            let currentQuestion;
            
            if (currentMode === 'two') {
                // 双人模式：获取当前玩家的题目
                const playerQuestions = currentPlayer === 1 ? player1Questions : player2Questions;
                const currentQuestionIndex = playerQuestions[playerQuestions.length - 1];
                currentQuestion = questions[currentQuestionIndex];
            } else {
                // 单人模式：获取当前题目
                currentQuestion = questions[questionsAnswered[currentQuestionIndex]];
            }
            
            showExplanation(currentQuestion.explanation);
            gameStatusElement.textContent = '时间到！已显示解析，请查看正确配平方法';
            gameStatusElement.style.color = '#e74c3c';
        }
    }, 1000);
}

// 加载题目
function loadQuestion() {
    const questions = balanceEquations[currentLevelType].questions;
    let currentQuestion;
    
    if (currentMode === 'two') {
        // 双人模式：为每个玩家生成随机题目
        let randomIndex;
        const playerQuestions = currentPlayer === 1 ? player1Questions : player2Questions;
        
        // 确保题目不重复
        do {
            randomIndex = Math.floor(Math.random() * questions.length);
        } while (playerQuestions.includes(randomIndex));
        
        // 添加到玩家的题目列表
        playerQuestions.push(randomIndex);
        currentQuestion = questions[randomIndex];
        
        // 更新题目信息
        const playerCurrentQuestion = currentPlayer === 1 ? player1CurrentQuestion : player2CurrentQuestion;
        currentQuestionElement.textContent = `玩家${currentPlayer}: 题目 ${playerCurrentQuestion + 1}/8`;
    } else {
        // 单人模式：随机选择题目，避免重复
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * questions.length);
        } while (questionsAnswered.includes(randomIndex) && questionsAnswered.length < questions.length);
        
        questionsAnswered.push(randomIndex);
        currentQuestion = questions[randomIndex];
        
        // 更新题目信息
        currentQuestionElement.textContent = `题目: ${currentQuestionIndex + 1}/8`;
    }
    
    // 生成方程式显示
    generateEquationDisplay(currentQuestion);
    
    // 初始化系数数组
    currentCoefficients = new Array(currentQuestion.correctCoefficients.length).fill(0);
    
    // 重置选中的系数
    selectedCoefficientIndex = -1;
    
    // 重置游戏状态
    if (currentMode === 'two') {
        // 显示当前玩家信息
        currentPlayerElement.textContent = `当前玩家: 玩家${currentPlayer}`;
        currentPlayerElement.style.color = currentPlayer === 1 ? '#3498db' : '#e74c3c';
        gameStatusElement.textContent = '';
    }
    
    // 重置计时器（双人模式）
    if (currentMode === 'two') {
        timer = 30;
        timerElement.textContent = timer;
    }
    
    // 自动选中第一个系数框
    setTimeout(() => {
        if (coefficientElements.length > 0) {
            selectCoefficient(0);
        }
    }, 100);
}

// 格式化化学式，将数字转换为下标，电荷转换为上标
function formatChemicalFormula(formula) {
    let result = '';
    let i = 0;
    
    while (i < formula.length) {
        let char = formula[i];
        
        // 处理 ^ 符号，表示上标的开始
        if (char === '^') {
            let j = i + 1;
            let charge = '';
            
            // 收集所有连续的电荷字符（数字和+/-）
            while (j < formula.length && (/\d/.test(formula[j]) || formula[j] === '+' || formula[j] === '-')) {
                charge += formula[j];
                j++;
            }
            
            if (charge) {
                result += '<sup>' + charge + '</sup>';
                i = j;
            } else {
                result += char;
                i++;
            }
        }
        // 检查是否是电荷符号的开始（数字后跟+或-）
        else if (/\d/.test(char)) {
            let number = char;
            let j = i + 1;
            
            // 收集所有连续的数字
            while (j < formula.length && /\d/.test(formula[j])) {
                number += formula[j];
                j++;
            }
            
            // 检查数字后面是否跟着+或-
            if (j < formula.length && (formula[j] === '+' || formula[j] === '-')) {
                // 这是一个电荷符号，转换为上标
                result += '<sup>' + number + formula[j] + '</sup>';
                i = j + 1;
            } else {
                // 这是一个普通数字，转换为下标
                result += '<sub>' + number + '</sub>';
                i = j;
            }
        } else if (char === '+' || char === '-') {
            // 单独的+或-符号，转换为上标
            result += '<sup>' + char + '</sup>';
            i++;
        } else {
            // 普通字符，直接添加
            result += char;
            i++;
        }
    }
    
    return result;
}

// 生成方程式显示
function generateEquationDisplay(question) {
    equationDisplay.innerHTML = '';
    coefficientInputs.innerHTML = '';
    
    // 创建反应物侧
    const reactantSide = document.createElement('div');
    reactantSide.className = 'reactant-side';
    
    question.reactants.forEach((reactant, index) => {
        const compound = document.createElement('div');
        compound.className = 'compound';
        
        // 创建系数元素
        const coefficient = document.createElement('div');
        coefficient.className = 'coefficient';
        coefficient.dataset.index = index;
        coefficient.textContent = '';
        
        // 添加拖拽事件监听
        coefficient.addEventListener('dragover', handleDragOver);
        coefficient.addEventListener('drop', handleDrop);
        
        // 添加点击事件监听（用于输入模式）
        coefficient.addEventListener('click', () => selectCoefficient(index));
        
        // 创建反应物文本
        const reactantText = document.createElement('span');
        reactantText.innerHTML = formatChemicalFormula(reactant);
        
        compound.appendChild(coefficient);
        compound.appendChild(reactantText);
        reactantSide.appendChild(compound);
        
        // 添加加号（除了最后一个）
        if (index < question.reactants.length - 1) {
            const plus = document.createElement('span');
            plus.textContent = '+';
            reactantSide.appendChild(plus);
        }
    });
    
    // 创建箭头
    const arrow = document.createElement('div');
    arrow.className = 'arrow';
    arrow.textContent = '→';
    
    // 创建生成物侧
    const productSide = document.createElement('div');
    productSide.className = 'product-side';
    
    question.products.forEach((product, index) => {
        const compound = document.createElement('div');
        compound.className = 'compound';
        
        // 创建系数元素
        const coefficientIndex = question.reactants.length + index;
        const coefficient = document.createElement('div');
        coefficient.className = 'coefficient';
        coefficient.dataset.index = coefficientIndex;
        coefficient.textContent = '';
        
        // 添加拖拽事件监听
        coefficient.addEventListener('dragover', handleDragOver);
        coefficient.addEventListener('drop', handleDrop);
        
        // 添加点击事件监听（用于输入模式）
        coefficient.addEventListener('click', () => selectCoefficient(coefficientIndex));
        
        // 创建生成物文本
        const productText = document.createElement('span');
        productText.innerHTML = formatChemicalFormula(product);
        
        compound.appendChild(coefficient);
        compound.appendChild(productText);
        productSide.appendChild(compound);
        
        // 添加加号（除了最后一个）
        if (index < question.products.length - 1) {
            const plus = document.createElement('span');
            plus.textContent = '+';
            productSide.appendChild(plus);
        }
    });
    
    // 添加到方程式显示区
    equationDisplay.appendChild(reactantSide);
    equationDisplay.appendChild(arrow);
    equationDisplay.appendChild(productSide);
    
    // 生成系数输入框（输入模式）
    const totalCompounds = question.reactants.length + question.products.length;
    for (let i = 0; i < totalCompounds; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group';
        
        const label = document.createElement('label');
        label.textContent = `系数 ${i + 1}:`;
        
        const input = document.createElement('input');
        input.type = 'number';
        input.className = 'coefficient-input';
        input.min = '1';
        input.max = '10';
        input.value = '0';
        input.dataset.index = i;
        
        input.addEventListener('change', (e) => {
            const value = parseInt(e.target.value) || 0;
            currentCoefficients[i] = value;
            updateCoefficientDisplay();
        });
        
        inputGroup.appendChild(label);
        inputGroup.appendChild(input);
        coefficientInputs.appendChild(inputGroup);
    }
    
    // 重新获取系数元素
    coefficientElements = document.querySelectorAll('.coefficient');
    
    // 添加数字卡片拖拽事件
    numberCards = document.querySelectorAll('.number-card');
    numberCards.forEach(card => {
        card.addEventListener('dragstart', handleDragStart);
    });
}

// 拖拽开始事件
function handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.value);
    e.target.classList.add('dragging');
}

// 拖拽经过事件
function handleDragOver(e) {
    e.preventDefault();
    e.target.classList.add('drag-over');
}

// 拖拽离开事件
function handleDragLeave(e) {
    e.target.classList.remove('drag-over');
}

// 放置事件
function handleDrop(e) {
    e.preventDefault();
    const value = e.dataTransfer.getData('text/plain');
    const index = parseInt(e.target.dataset.index);
    
    // 更新系数
    currentCoefficients[index] = parseInt(value);
    e.target.textContent = value;
    
    // 更新输入框
    updateInputFields();
    
    // 移除拖拽状态
    e.target.classList.remove('drag-over');
    document.querySelector('.dragging').classList.remove('dragging');
}

// 选择系数（用于输入模式）
function selectCoefficient(index) {
    selectedCoefficientIndex = index;
    
    // 移除之前的高亮
    coefficientElements.forEach(element => {
        element.classList.remove('selected');
    });
    
    // 高亮当前选中的系数
    if (coefficientElements[index]) {
        coefficientElements[index].classList.add('selected');
    }
    
    console.log('Selected coefficient:', index);
}

// 更新系数显示
function updateCoefficientDisplay() {
    coefficientElements.forEach((element, index) => {
        element.textContent = currentCoefficients[index] || '';
    });
}

// 更新输入框
function updateInputFields() {
    const inputs = document.querySelectorAll('.coefficient-input');
    inputs.forEach((input, index) => {
        input.value = currentCoefficients[index] || 0;
    });
}

// 重置系数
function resetCoefficients() {
    currentCoefficients = currentCoefficients.map(() => 0);
    updateCoefficientDisplay();
    updateInputFields();
    
    // 移除所有高亮
    coefficientElements.forEach(element => {
        element.classList.remove('selected');
    });
    selectedCoefficientIndex = -1;
    
    if (currentMode === 'two') {
        // 显示当前玩家信息
        currentPlayerElement.textContent = `当前玩家: 玩家${currentPlayer}`;
        currentPlayerElement.style.color = currentPlayer === 1 ? '#3498db' : '#e74c3c';
        gameStatusElement.textContent = '';
    } else {
        gameStatusElement.textContent = '系数已重置';
    }
}

// 显示提示
function showHint() {
    const questions = balanceEquations[currentLevelType].questions;
    let currentQuestion;
    
    if (currentMode === 'two') {
        // 双人模式：获取当前玩家的题目
        const playerQuestions = currentPlayer === 1 ? player1Questions : player2Questions;
        const currentQuestionIndex = playerQuestions[playerQuestions.length - 1];
        currentQuestion = questions[currentQuestionIndex];
    } else {
        // 单人模式：获取当前题目
        currentQuestion = questions[questionsAnswered[currentQuestionIndex]];
    }
    
    gameStatusElement.textContent = `提示: 正确系数为 ${currentQuestion.correctCoefficients.join(', ')}`;
    gameStatusElement.style.color = '#f39c12';
}

// 检查答案
function checkAnswer() {
    if (!gameStarted) return;
    
    const questions = balanceEquations[currentLevelType].questions;
    let currentQuestion;
    
    if (currentMode === 'two') {
        // 双人模式：获取当前玩家的题目
        const playerQuestions = currentPlayer === 1 ? player1Questions : player2Questions;
        const currentQuestionIndex = playerQuestions[playerQuestions.length - 1];
        currentQuestion = questions[currentQuestionIndex];
    } else {
        // 单人模式：获取当前题目
        currentQuestion = questions[questionsAnswered[currentQuestionIndex]];
    }
    
    const correctCoefficients = currentQuestion.correctCoefficients;
    
    // 检查系数是否正确
    const isCorrect = JSON.stringify(currentCoefficients) === JSON.stringify(correctCoefficients);
    
    if (isCorrect) {
        correctAnswers++;
        streak++;
        maxStreak = Math.max(maxStreak, streak);
        
        if (currentMode === 'single') {
            score += 15;
            player1ScoreElement.textContent = `得分: ${score}`;
        } else {
            // 双人模式得分逻辑
            if (currentPlayer === 1) {
                player1Score += 20;
                player1ScoreElement.textContent = `玩家1得分: ${player1Score}`;
            } else {
                player2Score += 20;
                player2ScoreElement.textContent = `玩家2得分: ${player2Score}`;
            }
        }
        
        gameStatusElement.textContent = '配平正确！';
        gameStatusElement.style.color = '#27ae60';
        
        // 显示配平方法解析
        showExplanation(currentQuestion.explanation);
    } else {
        wrongAnswers++;
        streak = 0;
        
        gameStatusElement.textContent = '配平错误，请重新尝试！';
        gameStatusElement.style.color = '#e74c3c';
    }
}

// 显示配平方法解析
function showExplanation(explanation) {
    console.log('showExplanation called with:', explanation);
    console.trace('Call stack:');
    explanationText.textContent = explanation;
    explanationModal.classList.remove('hidden');
    
    // 显示解析时暂停计时
    clearInterval(timerInterval);
}

// 结束游戏
function endGame() {
    gameStarted = false;
    clearInterval(timerInterval);
    
    // 显示游戏结束界面
    gameScreen.classList.add('hidden');
    gameOver.classList.remove('hidden');
    
    // 显示最终得分
    if (currentMode === 'single') {
        finalScoreElement.textContent = `最终得分: ${score}`;
    } else {
        finalScoreElement.textContent = `玩家1得分: ${player1Score}\n玩家2得分: ${player2Score}`;
    }
    
    // 显示成就
    let achievement = '';
    if (score >= 120) {
        achievement = '恭喜你获得了"配平大师"称号！';
    } else if (score >= 80) {
        achievement = '恭喜你获得了"配平能手"称号！';
    } else {
        achievement = '继续努力，争取更好的成绩！';
    }
    
    // 检查连胜成就
    if (maxStreak >= 5) {
        achievement += '\n恭喜你解锁了"配平达人"徽章！';
    }
    
    achievementElement.textContent = achievement;
}

// 再玩一次
function playAgain() {
    if (currentMode === 'single') {
        startSinglePlayerGame();
    } else {
        startTwoPlayerGame();
    }
}

// 返回菜单
function backToMenu() {
    gameStarted = false;
    clearInterval(timerInterval);
    
    // 显示模式选择界面
    gameOver.classList.add('hidden');
    gameScreen.classList.add('hidden');
    levelSelection.classList.add('hidden');
    modeSelection.classList.remove('hidden');
}

// 初始化游戏
function initGame() {
    console.log('高中无机化学方程式配平游戏初始化完成！');
}

// 启动游戏
initGame();
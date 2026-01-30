// 题库变量将通过HTML中的script标签加载

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 游戏状态变量
    let currentMode = '';
    let currentQuestionIndex = 0;
    let score = 0;
    let player1Score = 0;
    let player2Score = 0;
    let timer = 60;
    let timerInterval = null;
    let correctAnswers = 0;
    let wrongAnswers = 0;
    let streak = 0;
    let maxStreak = 0;
    let gameStarted = false;
    let questionsAnswered = [];
    let autoNextTimeout = null;
    let savedTimer = 0; // 保存显示解析时的倒计时时间
    
    // 双人模式状态变量
    let player1QuestionIndex = 0;
    let player2QuestionIndex = 0;
    let player1QuestionsAnswered = [];
    let player2QuestionsAnswered = [];
    let player1Correct = 0;
    let player2Correct = 0;
    let player1Answered = false;
    let player2Answered = false;

    // DOM元素
    const modeSelection = document.getElementById('mode-selection');
    const gameScreen = document.getElementById('game-screen');
    const gameOver = document.getElementById('game-over');
    const singlePlayerBtn = document.getElementById('single-player-btn');
    const twoPlayerBtn = document.getElementById('two-player-btn');
    const singlePlayerArea = document.getElementById('single-player-area');
    const twoPlayerArea = document.getElementById('two-player-area');
    const optionA = document.getElementById('option-a');
    const optionB = document.getElementById('option-b');
    const optionC = document.getElementById('option-c');
    const optionD = document.getElementById('option-d');
    const playAgainBtn = document.getElementById('play-again-btn');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');
    const questionText = document.getElementById('question-text');
    const timerElement = document.getElementById('timer');
    const player1Progress = document.getElementById('player1-progress');
    const player2Progress = document.getElementById('player2-progress');
    const gameStatusElement = document.getElementById('game-status');
    const finalScoreElement = document.getElementById('final-score');
    const achievementElement = document.getElementById('achievement');
    const explanationModal = document.getElementById('explanation-modal');
    const explanationText = document.getElementById('explanation-text');
    const closeExplanationBtn = document.getElementById('close-explanation-btn');
    const equationGameBtn = document.getElementById('equation-game-btn');
    const particleGameBtn = document.getElementById('particle-game-btn');
    
    // 双人模式DOM元素
    const player1Area = document.querySelector('.player1-area');
    const player2Area = document.querySelector('.player2-area');
    const player1ScoreDisplay = document.querySelector('.player1-area .player-score');
    const player2ScoreDisplay = document.querySelector('.player2-area .player-score');
    const player1QuestionText = document.querySelector('.player1-area .question-text');
    const player2QuestionText = document.querySelector('.player2-area .question-text');
    const player1Options = document.querySelectorAll('.player1-area .option-item');
    const player2Options = document.querySelectorAll('.player2-area .option-item');
    const player1Status = document.querySelector('.player1-area .game-status');
    const player2Status = document.querySelector('.player2-area .game-status');
    
    // 事件监听器
    if (singlePlayerBtn) singlePlayerBtn.addEventListener('click', startSinglePlayerGame);
    if (twoPlayerBtn) twoPlayerBtn.addEventListener('click', startTwoPlayerGame);
    if (optionA) optionA.addEventListener('click', () => checkAnswer(0));
    if (optionB) optionB.addEventListener('click', () => checkAnswer(1));
    if (optionC) optionC.addEventListener('click', () => checkAnswer(2));
    if (optionD) optionD.addEventListener('click', () => checkAnswer(3));
    if (playAgainBtn) playAgainBtn.addEventListener('click', playAgain);
    if (backToMenuBtn) backToMenuBtn.addEventListener('click', backToMenu);
    if (closeExplanationBtn) {
        // 使用匿名函数来处理点击事件，确保使用内部的变量和逻辑
        closeExplanationBtn.addEventListener('click', function() {
            console.log('Close button clicked');
            console.log('explanationModal:', explanationModal);
            if (explanationModal) {
                console.log('Adding hidden class to explanationModal');
                explanationModal.classList.add('hidden');
                console.log('Setting display style to none');
                explanationModal.style.display = 'none';
                console.log('explanationModal classes after adding hidden:', explanationModal.className);
                console.log('explanationModal display style:', explanationModal.style.display);
                
                // 清除自动跳转的定时器
                if (autoNextTimeout) {
                    clearTimeout(autoNextTimeout);
                    autoNextTimeout = null;
                }
                
                // 关闭模态框后继续加载下一题
                currentQuestionIndex++;
                
                if (currentMode === 'single') {
                    // 单人模式继续答题
                    loadQuestion();
                } else {
                    // 双人模式10题结束
                    if (currentQuestionIndex >= 10) {
                        endTwoPlayerGame();
                    } else {
                        loadQuestion();
                    }
                }
            } else {
                console.error('explanationModal is null or undefined');
            }
        });
    }
    
    // 双人模式选项点击事件
    if (player1Options) {
        player1Options.forEach((option, index) => {
            option.addEventListener('click', () => checkTwoPlayerAnswer(1, index));
        });
    }
    if (player2Options) {
        player2Options.forEach((option, index) => {
            option.addEventListener('click', () => checkTwoPlayerAnswer(2, index));
        });
    }
    
    // 化学方程式书写按钮事件监听器
    if (equationGameBtn) {
        equationGameBtn.addEventListener('click', () => {
            window.location.href = 'equation-game.html';
        });
    }
    
    // 粒子共存游戏按钮事件监听器
    if (particleGameBtn) {
        particleGameBtn.addEventListener('click', () => {
            window.location.href = 'particle-game.html';
        });
    }
    
    // 开始单人游戏
    function startSinglePlayerGame() {
        currentMode = 'single';
        currentQuestionIndex = 0;
        score = 0;
        correctAnswers = 0;
        wrongAnswers = 0;
        streak = 0;
        maxStreak = 0;
        questionsAnswered = [];
        gameStarted = true;
        
        // 清除任何现有的自动跳转定时器
        if (autoNextTimeout) {
            clearTimeout(autoNextTimeout);
            autoNextTimeout = null;
        }
        
        // 显示游戏界面
        modeSelection.classList.add('hidden');
        gameScreen.classList.remove('hidden');
        gameOver.classList.add('hidden');
        
        // 显示单人模式区域，隐藏双人模式区域
        if (singlePlayerArea) singlePlayerArea.classList.remove('hidden');
        if (twoPlayerArea) twoPlayerArea.classList.add('hidden');
        
        // 更新进度显示
        if (player1Progress) player1Progress.textContent = `玩家1：第${currentQuestionIndex + 1}题，共10题`;
        if (player2Progress) player2Progress.classList.add('hidden');
        
        // 加载第一题
        loadQuestion();
        startTimer();
    }
    
    // 开始双人游戏
    function startTwoPlayerGame() {
        currentMode = 'two';
        player1QuestionIndex = 0;
        player2QuestionIndex = 0;
        player1Score = 0;
        player2Score = 0;
        player1Correct = 0;
        player2Correct = 0;
        player1Answered = false;
        player2Answered = false;
        player1QuestionsAnswered = [];
        player2QuestionsAnswered = [];
        gameStarted = true;
        
        // 清除任何现有的自动跳转定时器
        if (autoNextTimeout) {
            clearTimeout(autoNextTimeout);
            autoNextTimeout = null;
        }
        
        // 清除计时器
        clearInterval(timerInterval);
        
        // 显示游戏界面
        modeSelection.classList.add('hidden');
        gameScreen.classList.remove('hidden');
        gameOver.classList.add('hidden');
        
        // 隐藏单人模式区域，显示双人模式区域
        if (singlePlayerArea) singlePlayerArea.classList.add('hidden');
        if (twoPlayerArea) twoPlayerArea.classList.remove('hidden');
        
        // 隐藏计时器
        if (timerElement) {
            timerElement.style.display = 'none';
        }
        
        // 隐藏玩家1进度，显示玩家2进度
        if (player1Progress) {
            player1Progress.classList.add('hidden');
        }
        if (player2Progress) {
            player2Progress.textContent = `第${player2QuestionsAnswered.length + 1}题，共10题`;
            player2Progress.classList.remove('hidden'); // 显示玩家2的进度
        }
        
        // 加载题目
        loadTwoPlayerQuestions();
        // 双人模式不启动计时器
    }
    
    // 加载双人模式题目
    function loadTwoPlayerQuestions() {
        // 为玩家1加载题目
        const player1Question = getRandomQuestion(player1QuestionsAnswered);
        if (player1Question) {
            if (player1QuestionText) {
                player1QuestionText.textContent = player1Question.text;
            }
            if (player1Options.length >= 4) {
                player1Options[0].textContent = `A. ${player1Question.options[0]}`;
                player1Options[1].textContent = `B. ${player1Question.options[1]}`;
                player1Options[2].textContent = `C. ${player1Question.options[2]}`;
                player1Options[3].textContent = `D. ${player1Question.options[3]}`;
            }
            if (player1Status) {
                player1Status.textContent = '';
            }
        } else {
            // 玩家1题目加载完成，结束游戏
            endTwoPlayerGame();
            return;
        }
        
        // 为玩家2加载题目
        const player2Question = getRandomQuestion(player2QuestionsAnswered);
        if (player2Question) {
            if (player2QuestionText) {
                player2QuestionText.textContent = player2Question.text;
            }
            if (player2Options.length >= 4) {
                player2Options[0].textContent = `A. ${player2Question.options[0]}`;
                player2Options[1].textContent = `B. ${player2Question.options[1]}`;
                player2Options[2].textContent = `C. ${player2Question.options[2]}`;
                player2Options[3].textContent = `D. ${player2Question.options[3]}`;
            }
            if (player2Status) {
                player2Status.textContent = '';
            }
        } else {
            // 玩家2题目加载完成，结束游戏
            endTwoPlayerGame();
            return;
        }
        
        // 更新题目索引
        player1QuestionIndex = player1QuestionsAnswered.length - 1;
        player2QuestionIndex = player2QuestionsAnswered.length - 1;
        
        // 更新进度显示
        if (player1Progress) {
            player1Progress.classList.add('hidden'); // 确保玩家1进度被隐藏
        }
        if (player2Progress) player2Progress.textContent = `第${player2QuestionsAnswered.length}题，共10题`;
        
        // 重置回答状态
        player1Answered = false;
        player2Answered = false;
    }
    
    // 获取随机题目，避免重复
    function getRandomQuestion(answeredQuestions) {
        if (answeredQuestions.length >= 10) {
            return null;
        }
        
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * questions.length);
        } while (answeredQuestions.includes(randomIndex));
        
        answeredQuestions.push(randomIndex);
        return questions[randomIndex];
    }
    
    // 加载题目（单人模式）
    function loadQuestion() {
        if (currentQuestionIndex < 10) {
            const currentQuestion = questions[currentQuestionIndex];
            questionText.textContent = currentQuestion.text;
            
            // 更新进度显示
            if (player1Progress) player1Progress.textContent = `玩家1：第${currentQuestionIndex + 1}题，共10题`;
            
            // 显示四个选项
            if (optionA && optionB && optionC && optionD) {
                optionA.textContent = `A. ${currentQuestion.options[0]}`;
                optionB.textContent = `B. ${currentQuestion.options[1]}`;
                optionC.textContent = `C. ${currentQuestion.options[2]}`;
                optionD.textContent = `D. ${currentQuestion.options[3]}`;
            }
            
            gameStatusElement.textContent = '';
        } else {
            // 题目加载完成，结束游戏
            endSinglePlayerGame();
        }
    }
    
    // 检查双人模式答案
    function checkTwoPlayerAnswer(player, userAnswer) {
        if (!gameStarted) return;
        
        // 检查是否已经回答过
        if ((player === 1 && player1Answered) || (player === 2 && player2Answered)) {
            return;
        }
        
        // 获取当前题目
        const currentQuestion = player === 1 ? 
            questions[player1QuestionsAnswered[player1QuestionIndex]] : 
            questions[player2QuestionsAnswered[player2QuestionIndex]];
        
        const isCorrect = userAnswer === currentQuestion.correctAnswer;
        
        if (player === 1) {
            player1Answered = true;
            if (isCorrect) {
                player1Correct++;
                player1Score += 15;
                if (player1ScoreDisplay) {
                    player1ScoreDisplay.textContent = `得分: ${player1Score}`;
                }
                if (player1Status) {
                    player1Status.textContent = '回答正确！';
                    player1Status.style.color = '#27ae60';
                }
            } else {
                if (player1Status) {
                    player1Status.textContent = '回答错误！';
                    player1Status.style.color = '#e74c3c';
                }
            }
        } else if (player === 2) {
            player2Answered = true;
            if (isCorrect) {
                player2Correct++;
                player2Score += 15;
                if (player2ScoreDisplay) {
                    player2ScoreDisplay.textContent = `得分: ${player2Score}`;
                }
                if (player2Status) {
                    player2Status.textContent = '回答正确！';
                    player2Status.style.color = '#27ae60';
                }
            } else {
                if (player2Status) {
                    player2Status.textContent = '回答错误！';
                    player2Status.style.color = '#e74c3c';
                }
            }
        }
        
        // 显示解析
        showExplanation(currentQuestion.explanation);
        
        // 检查是否两位玩家都已回答
        if (player1Answered && player2Answered) {
            // 延迟后加载新题目
            setTimeout(() => {
                // 检查是否达到结束条件（每人10道题）
                if (player1QuestionsAnswered.length >= 10 || player2QuestionsAnswered.length >= 10) {
                    endTwoPlayerGame();
                } else {
                    loadTwoPlayerQuestions();
                }
            }, 2000);
        }
    }
    
    // 开始计时器
    function startTimer() {
        clearInterval(timerInterval);
        // 如果有保存的时间，则使用保存的时间，否则从60秒开始
        if (savedTimer > 0) {
            timer = savedTimer;
            savedTimer = 0; // 重置保存的时间
        } else {
            timer = 60;
        }
        timerElement.textContent = `时间: ${timer}s`;
        
        timerInterval = setInterval(() => {
            timer--;
            timerElement.textContent = `时间: ${timer}s`;
            
            if (timer <= 0) {
                clearInterval(timerInterval);
                // 时间到，自动判断为错误
                if (currentMode === 'single') {
                    checkAnswer(false);
                } else {
                    // 双人模式时间到，视为两位玩家都回答错误
                    if (!player1Answered) {
                        player1Answered = true;
                        if (player1Status) {
                            player1Status.textContent = '时间到！';
                            player1Status.style.color = '#e74c3c';
                        }
                    }
                    if (!player2Answered) {
                        player2Answered = true;
                        if (player2Status) {
                            player2Status.textContent = '时间到！';
                            player2Status.style.color = '#e74c3c';
                        }
                    }
                    
                    // 加载新题目
                    setTimeout(() => {
                        player1QuestionIndex++;
                        player2QuestionIndex++;
                        
                        if (player1QuestionIndex >= 10 || player2QuestionIndex >= 10) {
                            endTwoPlayerGame();
                        } else {
                            loadTwoPlayerQuestions();
                        }
                    }, 2000);
                }
            }
        }, 1000);
    }
    
    // 检查答案（单人模式）
    function checkAnswer(userAnswer) {
        if (!gameStarted) return;
        
        const currentQuestion = questions[currentQuestionIndex];
        const isCorrect = userAnswer === currentQuestion.correctAnswer;
        
        if (isCorrect) {
            correctAnswers++;
            streak++;
            maxStreak = Math.max(maxStreak, streak);
            
            // 计算得分（基础分10分，连续答对额外加分）
            const baseScore = 10;
            const streakBonus = Math.min(streak - 1, 5) * 2; // 最多额外加10分
            score += baseScore + streakBonus;
            
            gameStatusElement.textContent = '回答正确！';
            gameStatusElement.style.color = '#27ae60';
            
            // 显示解析
            showExplanation(currentQuestion.explanation);
            
            // 自动关闭模态框并跳转到下一题
            autoNextTimeout = setTimeout(() => {
                if (explanationModal) {
                    console.log('Auto closing modal - adding hidden class');
                    explanationModal.classList.add('hidden');
                    console.log('Auto closing modal - setting display to none');
                    explanationModal.style.display = 'none';
                }
                currentQuestionIndex++;
                autoNextTimeout = null;
                
                if (currentQuestionIndex >= 10) {
                    endSinglePlayerGame();
                } else {
                    loadQuestion();
                    startTimer(); // 重新开始倒计时
                }
            }, 3000);
            
            return;
        } else {
            wrongAnswers++;
            streak = 0;
            
            gameStatusElement.textContent = '回答错误！';
            gameStatusElement.style.color = '#e74c3c';
            
            // 显示错题解析
            showExplanation(currentQuestion.explanation);
            
            // 自动关闭模态框并跳转到下一题
            autoNextTimeout = setTimeout(() => {
                if (explanationModal) {
                    console.log('Auto closing modal - adding hidden class');
                    explanationModal.classList.add('hidden');
                    console.log('Auto closing modal - setting display to none');
                    explanationModal.style.display = 'none';
                }
                currentQuestionIndex++;
                autoNextTimeout = null;
                
                if (currentQuestionIndex >= 10) {
                    endGame();
                } else {
                    loadQuestion();
                    startTimer(); // 重新开始倒计时
                }
            }, 3000);
            
            return;
        }
    }
    
    // 显示错题解析
    function showExplanation(explanation) {
        console.log('showExplanation function called');
        console.log('explanationModal:', explanationModal);
        console.log('explanationText:', explanationText);
        if (explanationModal && explanationText) {
            console.log('Setting explanation text:', explanation);
            explanationText.textContent = explanation;
            console.log('Removing hidden class from explanationModal');
            explanationModal.classList.remove('hidden');
            console.log('Setting display style to flex');
            explanationModal.style.display = 'flex';
            console.log('explanationModal classes after removing hidden:', explanationModal.className);
            console.log('explanationModal display style:', explanationModal.style.display);
            
            // 只有单人模式才需要保存倒计时时间并暂停
            if (currentMode === 'single') {
                savedTimer = timer;
                clearInterval(timerInterval);
            }
        } else {
            console.error('explanationModal or explanationText is null or undefined');
        }
    }
    
    // 确保模态框在页面加载时是隐藏的
    if (explanationModal) {
        console.log('Page loaded, ensuring modal is hidden');
        console.log('explanationModal initial classes:', explanationModal.className);
        explanationModal.classList.add('hidden');
        console.log('explanationModal classes after adding hidden:', explanationModal.className);
    } else {
        console.error('explanationModal not found during page load');
    }
    
    // 关闭解析
    function closeExplanation() {
        console.log('closeExplanation function called');
        console.log('explanationModal:', explanationModal);
        if (explanationModal) {
            console.log('Adding hidden class to explanationModal');
            explanationModal.classList.add('hidden');
            console.log('Setting display style to none');
            explanationModal.style.display = 'none';
            console.log('explanationModal classes after adding hidden:', explanationModal.className);
            console.log('explanationModal display style:', explanationModal.style.display);
            
            // 清除自动跳转的定时器
            if (autoNextTimeout) {
                clearTimeout(autoNextTimeout);
                autoNextTimeout = null;
            }
            
            // 关闭模态框后继续加载下一题
            currentQuestionIndex++;
            
            if (currentMode === 'single') {
                // 单人模式继续答题
                loadQuestion();
                startTimer(); // 重新开始倒计时
            } else {
                // 双人模式10题结束
                if (currentQuestionIndex >= 10) {
                    endTwoPlayerGame();
                } else {
                    loadQuestion();
                    startTimer(); // 重新开始倒计时
                }
            }
        } else {
            console.error('explanationModal is null or undefined');
        }
    }
    
    // 结束单人游戏
    function endSinglePlayerGame() {
        gameStarted = false;
        clearInterval(timerInterval);
        
        // 显示游戏结束界面
        gameScreen.classList.add('hidden');
        gameOver.classList.remove('hidden');
        
        // 显示最终得分
        finalScoreElement.textContent = `最终得分: ${score}`;
        
        // 显示成就
        let achievement = '';
        if (score >= 100) {
            achievement = '恭喜你获得了"STSE大师"称号！';
        } else if (score >= 60) {
            achievement = '恭喜你获得了"STSE能手"称号！';
        } else {
            achievement = '继续努力，你可以做得更好！';
        }
        achievementElement.textContent = achievement;
    }
    
    // 结束双人游戏
    function endTwoPlayerGame() {
        gameStarted = false;
        clearInterval(timerInterval);
        
        // 显示游戏结束界面
        gameScreen.classList.add('hidden');
        gameOver.classList.remove('hidden');
        
        // 显示最终得分
        finalScoreElement.textContent = `玩家1: ${player1Score} 分 | 玩家2: ${player2Score} 分`;
        
        // 显示成就
        let achievement = '';
        if (player1Score > player2Score) {
            achievement = '玩家1获胜！恭喜你获得了"STSE大师"称号！';
        } else if (player2Score > player1Score) {
            achievement = '玩家2获胜！恭喜你获得了"STSE大师"称号！';
        } else {
            achievement = '平局！你们都是"STSE能手"！';
        }
        achievementElement.textContent = achievement;
    }
    
    // 再玩一次
    function playAgain() {
        gameOver.classList.add('hidden');
        modeSelection.classList.remove('hidden');
    }
    
    // 返回主菜单
    function backToMenu() {
        // 重置游戏状态
        currentMode = '';
        currentQuestionIndex = 0;
        score = 0;
        player1Score = 0;
        player2Score = 0;
        timer = 60;
        correctAnswers = 0;
        wrongAnswers = 0;
        streak = 0;
        maxStreak = 0;
        gameStarted = false;
        questionsAnswered = [];
        
        // 显示模式选择界面
        gameOver.classList.add('hidden');
        gameScreen.classList.add('hidden');
        modeSelection.classList.remove('hidden');
    }
});


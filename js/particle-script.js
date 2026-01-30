// 游戏状态变量
let currentMode = '';
let timer = 60;
let timerInterval = null;
let player1Ions = [];
let player2Ions = [];
let selectedIons = new Set();
let gameStarted = false;
let player1Score = 0;
let player2Score = 0;
let streak = 0;
let totalScore = 0;
let aiTurn = false;
let player1MoveCount = 0; // 玩家1移动次数
let player2MoveCount = 0; // 玩家2移动次数
let maxMoveCount = 10; // 最大移动次数

// DOM元素
const modeSelection = document.getElementById('mode-selection');
const gameScreen = document.getElementById('game-screen');
const gameOver = document.getElementById('game-over');
const singlePlayerBtn = document.getElementById('single-player-btn');
const twoPlayerBtn = document.getElementById('two-player-btn');
const backToMainBtn = document.getElementById('back-to-main-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const backToMenuBtn = document.getElementById('back-to-menu-btn');
const timerElement = document.getElementById('timer');
const player1ScoreElement = document.getElementById('player1-score');
const player2ScoreElement = document.getElementById('player2-score');
const ionsContainer = document.getElementById('ions-container');
const player1IonsElement = document.getElementById('player1-ions');
const player2IonsElement = document.getElementById('player2-ions');
const timerDisplayElement = document.getElementById('timer-display');
const player1CountElement = document.getElementById('player1-count');
const player2CountElement = document.getElementById('player2-count');
const gameStatusElement = document.getElementById('game-status');
const finalScoreElement = document.getElementById('final-score');
const achievementElement = document.getElementById('achievement');
const analysisElement = document.getElementById('analysis');

// 32种常见阴阳离子数据
const ions = [
    { symbol: 'H<sup>+</sup>', name: '氢离子', type: 'cation', formula: 'H+' },
    { symbol: 'Na<sup>+</sup>', name: '钠离子', type: 'cation', formula: 'Na+' },
    { symbol: 'K<sup>+</sup>', name: '钾离子', type: 'cation', formula: 'K+' },
    { symbol: 'Mg<sup>2+</sup>', name: '镁离子', type: 'cation', formula: 'Mg2+' },
    { symbol: 'Ca<sup>2+</sup>', name: '钙离子', type: 'cation', formula: 'Ca2+' },
    { symbol: 'Fe<sup>2+</sup>', name: '亚铁离子', type: 'cation', formula: 'Fe2+' },
    { symbol: 'Fe<sup>3+</sup>', name: '铁离子', type: 'cation', formula: 'Fe3+' },
    { symbol: 'Cu<sup>2+</sup>', name: '铜离子', type: 'cation', formula: 'Cu2+' },
    { symbol: 'Zn<sup>2+</sup>', name: '锌离子', type: 'cation', formula: 'Zn2+' },
    { symbol: 'Al<sup>3+</sup>', name: '铝离子', type: 'cation', formula: 'Al3+' },
    { symbol: 'Ba<sup>2+</sup>', name: '钡离子', type: 'cation', formula: 'Ba2+' },
    { symbol: 'NH<sub>4</sub><sup>+</sup>', name: '铵根离子', type: 'cation', formula: 'NH4+' },
    { symbol: 'OH<sup>-</sup>', name: '氢氧根离子', type: 'anion', formula: 'OH-' },
    { symbol: 'Cl<sup>-</sup>', name: '氯离子', type: 'anion', formula: 'Cl-' },
    { symbol: 'Br<sup>-</sup>', name: '溴离子', type: 'anion', formula: 'Br-' },
    { symbol: 'I<sup>-</sup>', name: '碘离子', type: 'anion', formula: 'I-' },
    { symbol: 'NO<sub>3</sub><sup>-</sup>', name: '硝酸根离子', type: 'anion', formula: 'NO3-' },
    { symbol: 'NO<sub>2</sub><sup>-</sup>', name: '亚硝酸根离子', type: 'anion', formula: 'NO2-' },
    { symbol: 'SO<sub>4</sub><sup>2-</sup>', name: '硫酸根离子', type: 'anion', formula: 'SO4^2-' },
    { symbol: 'CO<sub>3</sub><sup>2-</sup>', name: '碳酸根离子', type: 'anion', formula: 'CO3^2-' },
    { symbol: 'HCO<sub>3</sub><sup>-</sup>', name: '碳酸氢根离子', type: 'anion', formula: 'HCO3-' },
    { symbol: 'PO<sub>4</sub><sup>3-</sup>', name: '磷酸根离子', type: 'anion', formula: 'PO4^3-' },
    { symbol: 'HPO<sub>4</sub><sup>2-</sup>', name: '磷酸氢根离子', type: 'anion', formula: 'HPO4^2-' },
    { symbol: 'H<sub>2</sub>PO<sub>4</sub><sup>-</sup>', name: '磷酸二氢根离子', type: 'anion', formula: 'H2PO4-' },
    { symbol: 'SO<sub>3</sub><sup>2-</sup>', name: '亚硫酸根离子', type: 'anion', formula: 'SO3^2-' },
    { symbol: '[Al(OH)<sub>4</sub>]<sup>-</sup>', name: '四羟基合铝酸根离子', type: 'anion', formula: 'Al(OH)4-' },
    { symbol: 'MnO<sub>4</sub><sup>-</sup>', name: '高锰酸根离子', type: 'anion', formula: 'MnO4-' },
    { symbol: 'Cr<sub>2</sub>O<sub>7</sub><sup>2-</sup>', name: '重铬酸根离子', type: 'anion', formula: 'Cr2O7^2-' },
    { symbol: 'S<sup>2-</sup>', name: '硫离子', type: 'anion', formula: 'S2-' },
    { symbol: 'HS<sup>-</sup>', name: '硫氢根离子', type: 'anion', formula: 'HS-' },
    { symbol: 'ClO<sub>3</sub><sup>-</sup>', name: '氯酸根离子', type: 'anion', formula: 'ClO3-' },
    { symbol: 'Ag<sup>+</sup>', name: '银离子', type: 'cation', formula: 'Ag+' }
];

// 离子共存判定逻辑
function canCoexist(newIon, existingIons) {
    // 检查与现有离子是否能共存
    for (const ion of existingIons) {
        // 生成沉淀的情况
        if (formsPrecipitate(newIon, ion)) {
            return false;
        }
        // 生成气体的情况
        if (formsGas(newIon, ion)) {
            return false;
        }
        // 生成弱电解质的情况
        if (formsWeakElectrolyte(newIon, ion)) {
            return false;
        }
        // 简单氧化还原反应
        if (redoxReaction(newIon, ion)) {
            return false;
        }
    }
    return true;
}

// 生成沉淀的判定
function formsPrecipitate(ion1, ion2) {
    const precipitateRules = {
        'Mg2+': ['OH-', 'CO3^2-'],
        'Ca2+': ['CO3^2-', 'SO4^2-'],
        'Fe2+': ['OH-', 'CO3^2-', 'S2-'],
        'Fe3+': ['OH-', 'CO3^2-', 'S2-'],
        'Cu2+': ['OH-', 'CO3^2-', 'S2-'],
        'Ba2+': ['SO4^2-', 'CO3^2-'],
        'Ag+': ['Cl-', 'Br-', 'I-', 'OH-', 'CO3^2-', 'SO4^2-', 'S2-'],
        'Zn2+': ['OH-', 'CO3^2-', 'S2-'],
        'Al3+': ['OH-', 'CO3^2-', 'S2-'],
        'S2-': ['Fe2+', 'Fe3+', 'Cu2+', 'Zn2+', 'Al3+', 'Ag+']
    };
    
    if (precipitateRules[ion1.formula] && precipitateRules[ion1.formula].includes(ion2.formula)) {
        return true;
    }
    if (precipitateRules[ion2.formula] && precipitateRules[ion2.formula].includes(ion1.formula)) {
        return true;
    }
    return false;
}

// 生成气体的判定
function formsGas(ion1, ion2) {
    // H+与CO3^2-、HCO3-、SO3^2-反应生成CO2、SO2
    if ((ion1.formula === 'H+' && (ion2.formula === 'CO3^2-' || ion2.formula === 'HCO3-' || ion2.formula === 'SO3^2-' || ion2.formula === 'S2-' || ion2.formula === 'HS-')) ||
        (ion2.formula === 'H+' && (ion1.formula === 'CO3^2-' || ion1.formula === 'HCO3-' || ion1.formula === 'SO3^2-' || ion1.formula === 'S2-' || ion1.formula === 'HS-'))) {
        return true;
    }
    // OH-与NH4+反应生成NH3
    if ((ion1.formula === 'OH-' && ion2.formula === 'NH4+') ||
        (ion2.formula === 'OH-' && ion1.formula === 'NH4+')) {
        return true;
    }
    return false;
}

// 生成弱电解质的判定
function formsWeakElectrolyte(ion1, ion2) {
    // H+与OH-反应生成H2O
    if ((ion1.formula === 'H+' && ion2.formula === 'OH-') ||
        (ion2.formula === 'H+' && ion1.formula === 'OH-')) {
        return true;
    }
    // H+与弱酸根离子生成弱酸
    const weakAcids = {
        'H+': ['CO3^2-', 'HCO3-', 'OH-', 'SO3^2-', 'HPO4^2-', 'H2PO4^-', 'S2-', 'HS-']
    };
    if (weakAcids[ion1.formula] && weakAcids[ion1.formula].includes(ion2.formula)) {
        return true;
    }
    if (weakAcids[ion2.formula] && weakAcids[ion2.formula].includes(ion1.formula)) {
        return true;
    }
    // Al3+与Al(OH)4-反应生成Al(OH)3
    if ((ion1.formula === 'Al3+' && ion2.formula === 'Al(OH)4-') ||
        (ion2.formula === 'Al3+' && ion1.formula === 'Al(OH)4-')) {
        return true;
    }
    // Al3+与HCO3-发生双水解反应
    if ((ion1.formula === 'Al3+' && ion2.formula === 'HCO3-') ||
        (ion2.formula === 'Al3+' && ion1.formula === 'HCO3-')) {
        return true;
    }
    return false;
}

// 简单氧化还原反应判定
function redoxReaction(ion1, ion2) {
    // 常见氧化还原反应规则
    const redoxRules = {
        // 氧化剂: 还原剂
        'MnO4-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-'],
        'Cr2O7^2-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-'],
        'NO3-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-'], // 酸性条件
        'NO2-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-'], // 酸性条件
        'ClO3-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-'], // 酸性条件
        'Fe3+': ['Fe2+', 'S2-', 'SO3^2-', 'I-'],
        'Cu2+': ['S2-', 'I-']
    };
    
    // 检查是否存在氧化还原反应
    if (redoxRules[ion1.formula] && redoxRules[ion1.formula].includes(ion2.formula)) {
        return true;
    }
    if (redoxRules[ion2.formula] && redoxRules[ion2.formula].includes(ion1.formula)) {
        return true;
    }
    
    // 特殊情况：H+参与的氧化还原反应
    // 例如：MnO4- + Fe2+ + H+ → Mn2+ + Fe3+ + H2O
    const acidRedoxRules = {
        'MnO4-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-'],
        'Cr2O7^2-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-'],
        'NO3-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-'],
        'NO2-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-'],
        'ClO3-': ['Fe2+', 'S2-', 'SO3^2-', 'I-', 'Br-']
    };
    
    // 检查是否有H+存在，并且满足酸性条件下的氧化还原反应
    // 这里简化处理，假设只要有H+存在，就满足酸性条件
    return false;
}

// 初始化离子池
function initIonPool() {
    console.log('初始化离子池');
    ionsContainer.innerHTML = '';
    ions.forEach(ion => {
        const ionElement = document.createElement('div');
        ionElement.className = 'ion-item';
        ionElement.dataset.formula = ion.formula;
        ionElement.dataset.name = ion.name;
        ionElement.dataset.type = ion.type;
        ionElement.draggable = true;
        ionElement.innerHTML = `
            <div class="ion-symbol">${ion.symbol}</div>
            <div class="ion-name">${ion.name}</div>
        `;
        ionElement.addEventListener('click', () => selectIon(ion));
        // 添加拖拽事件监听
        ionElement.addEventListener('dragstart', (e) => handleDragStart(e, ion));
        ionElement.addEventListener('dragend', handleDragEnd);
        ionsContainer.appendChild(ionElement);
    });
    
    // 添加拖放事件监听
    const player1Box = document.getElementById('player1-box');
    const player2Box = document.getElementById('player2-box');
    
    console.log('获取玩家方框元素:', player1Box, player2Box);
    
    if (player1Box) {
        // 玩家1的方框
        player1Box.addEventListener('dragover', handleDragOver);
        player1Box.addEventListener('dragenter', handleDragEnter);
        player1Box.addEventListener('dragleave', handleDragLeave);
        player1Box.addEventListener('drop', (e) => handleDrop(e, 'player1'));
        console.log('为玩家1方框添加了拖放事件监听');
    }
    
    if (player2Box) {
        // 玩家2的方框
        player2Box.addEventListener('dragover', handleDragOver);
        player2Box.addEventListener('dragenter', handleDragEnter);
        player2Box.addEventListener('dragleave', handleDragLeave);
        player2Box.addEventListener('drop', (e) => handleDrop(e, 'player2'));
        console.log('为玩家2方框添加了拖放事件监听');
    }
}

// 选择离子
function selectIon(ion) {
    if (!gameStarted || selectedIons.has(ion.formula)) {
        return;
    }
    
    // 检查是否能与现有离子共存
    if (currentMode === 'single' || currentMode === 'two') {
        if (currentMode === 'two') {
            // 双人模式下，不管是否成功，都增加移动次数
            player1MoveCount++;
            timerDisplayElement.textContent = `移动次数: ${player1MoveCount}/${maxMoveCount}`;
        }
        
        if (canCoexist(ion, player1Ions)) {
            // 加入玩家1的离子列表
            player1Ions.push(ion);
            player1Score++;
            selectedIons.add(ion.formula);
            updatePlayerIonsDisplay();
            updateScoreDisplay();
            markIonAsSelected(ion.formula);
            gameStatusElement.textContent = '移入成功！';
            gameStatusElement.style.color = '#27ae60';
            
            // 单人模式下AI选择离子
            if (currentMode === 'single') {
                setTimeout(aiSelectIon, 500);
            } else if (currentMode === 'two') {
                // 双人模式下检查是否达到最大移动次数
                if (player1MoveCount >= maxMoveCount && player2MoveCount >= maxMoveCount) {
                    endGame();
                }
            }
        } else {
            gameStatusElement.textContent = '移入失败，离子不能共存！';
            gameStatusElement.style.color = '#e74c3c';
            
            // 移入不能共存时，直接轮到下一个人移动
            if (currentMode === 'single') {
                // 单人模式下直接轮到AI
                setTimeout(aiSelectIon, 500);
            } else if (currentMode === 'two') {
                // 双人模式下直接轮到玩家2
                gameStatusElement.textContent = '移入失败，离子不能共存！轮到玩家2移动。';
                // 检查是否达到最大移动次数
                if (player1MoveCount >= maxMoveCount && player2MoveCount >= maxMoveCount) {
                    endGame();
                }
            }
        }
    }
}

// AI选择离子
function aiSelectIon() {
    if (!gameStarted) return;
    
    // 过滤未选择的离子
    const availableIons = ions.filter(ion => !selectedIons.has(ion.formula));
    if (availableIons.length === 0) return;
    
    // AI选择策略：优先选择能与现有离子共存的离子
    let selectedIon = null;
    
    // 尝试找到能与现有离子共存的离子
    for (const ion of availableIons) {
        if (canCoexist(ion, player2Ions)) {
            selectedIon = ion;
            break;
        }
    }
    
    // 如果没有能共存的，随机选择一个
    if (!selectedIon) {
        selectedIon = availableIons[Math.floor(Math.random() * availableIons.length)];
    }
    
    // 检查是否能共存
    if (canCoexist(selectedIon, player2Ions)) {
        player2Ions.push(selectedIon);
        player2Score++;
        gameStatusElement.textContent = 'AI选择了: ' + selectedIon.symbol;
        gameStatusElement.style.color = '#3498db';
    } else {
        gameStatusElement.textContent = 'AI选择失败，离子不能共存！';
        gameStatusElement.style.color = '#e74c3c';
    }
    
    selectedIons.add(selectedIon.formula);
    updatePlayerIonsDisplay();
    updateScoreDisplay();
    markIonAsSelected(selectedIon.formula);
}

// 标记离子为已选择
function markIonAsSelected(formula) {
    const ionElement = document.querySelector(`.ion-item[data-formula="${formula}"]`);
    if (ionElement) {
        ionElement.classList.add('selected');
    }
}

// 拖拽开始事件
function handleDragStart(e, ion) {
    console.log('拖拽开始:', ion);
    if (!gameStarted || selectedIons.has(ion.formula)) {
        console.log('拖拽被阻止:', !gameStarted ? '游戏未开始' : '离子已被选择');
        e.preventDefault();
        return;
    }
    // 确保离子对象可以被正确序列化
    const ionData = {
        symbol: ion.symbol,
        name: ion.name,
        type: ion.type,
        formula: ion.formula
    };
    console.log('拖拽数据:', ionData);
    e.dataTransfer.setData('text/plain', JSON.stringify(ionData));
    e.dataTransfer.effectAllowed = 'copy';
    // 添加拖拽效果
    e.target.style.opacity = '0.5';
    console.log('拖拽开始事件处理完成');
}

// 拖拽结束事件
function handleDragEnd(e) {
    // 清除所有拖拽相关的样式
    const playerBoxes = document.querySelectorAll('.player-box');
    playerBoxes.forEach(box => {
        box.classList.remove('drag-over');
    });
    // 恢复元素透明度
    e.target.style.opacity = '1';
}

// 拖拽悬停事件
function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
}

// 拖拽进入事件
function handleDragEnter(e) {
    console.log('拖拽进入:', e.target);
    e.preventDefault();
    e.target.classList.add('drag-over');
}

// 拖拽离开事件
function handleDragLeave(e) {
    console.log('拖拽离开:', e.target);
    e.target.classList.remove('drag-over');
}

// 拖拽放置事件
function handleDrop(e, player) {
    console.log('拖拽放置开始，玩家:', player);
    e.preventDefault();
    e.target.classList.remove('drag-over');
    
    if (!gameStarted) {
        console.log('游戏未开始');
        gameStatusElement.textContent = '游戏尚未开始！';
        gameStatusElement.style.color = '#e74c3c';
        return;
    }
    
    const ionData = e.dataTransfer.getData('text/plain');
    console.log('获取到的拖拽数据:', ionData);
    if (!ionData) {
        console.log('未找到离子数据');
        gameStatusElement.textContent = '未找到离子数据！';
        gameStatusElement.style.color = '#e74c3c';
        return;
    }
    
    try {
        const ion = JSON.parse(ionData);
        console.log('解析后的离子数据:', ion);
                
                if (selectedIons.has(ion.formula)) {
                    console.log('离子已被选择:', ion.formula);
                    gameStatusElement.textContent = '该离子已被选择！';
                    gameStatusElement.style.color = '#e74c3c';
                    return;
                }
                
                // 检查是否能与现有离子共存
                if (player === 'player1') {
                    console.log('检查玩家1的离子共存:', ion, player1Ions);
                    if (currentMode === 'two') {
                        // 双人模式下，不管是否成功，都增加移动次数
                        player1MoveCount++;
                        timerDisplayElement.textContent = `移动次数: ${player1MoveCount}/${maxMoveCount}`;
                    }
                    
                    if (canCoexist(ion, player1Ions)) {
                        console.log('离子可以共存，添加到玩家1');
                        // 加入玩家1的离子列表
                        player1Ions.push(ion);
                        player1Score++;
                        selectedIons.add(ion.formula);
                        console.log('更新玩家1离子显示');
                        updatePlayerIonsDisplay();
                        updateScoreDisplay();
                        markIonAsSelected(ion.formula);
                        gameStatusElement.textContent = '移入成功！';
                        gameStatusElement.style.color = '#27ae60';
                        console.log('玩家1移入成功:', ion.formula);
                        
                        // 单人模式下AI选择离子
                        if (currentMode === 'single') {
                            setTimeout(aiSelectIon, 500);
                        } else if (currentMode === 'two') {
                            // 双人模式下检查是否达到最大移动次数
                            if (player1MoveCount >= maxMoveCount && player2MoveCount >= maxMoveCount) {
                                endGame();
                            }
                        }
                    } else {
                        console.log('离子不能共存');
                        gameStatusElement.textContent = '移入失败，离子不能共存！';
                        gameStatusElement.style.color = '#e74c3c';
                        
                        // 移入不能共存时，直接轮到下一个人移动
                        if (currentMode === 'single') {
                            // 单人模式下直接轮到AI
                            setTimeout(aiSelectIon, 500);
                        } else if (currentMode === 'two') {
                            // 双人模式下直接轮到玩家2
                            gameStatusElement.textContent = '移入失败，离子不能共存！轮到玩家2移动。';
                            // 检查是否达到最大移动次数
                            if (player1MoveCount >= maxMoveCount && player2MoveCount >= maxMoveCount) {
                                endGame();
                            }
                        }
                    }
                } else if (player === 'player2' && currentMode === 'two') {
                    console.log('检查玩家2的离子共存:', ion, player2Ions);
                    // 双人模式下，不管是否成功，都增加移动次数
                    player2MoveCount++;
                    timerDisplayElement.textContent = `移动次数: ${player2MoveCount}/${maxMoveCount}`;
                    
                    // 双人模式下玩家2的选择
                    if (canCoexist(ion, player2Ions)) {
                        console.log('离子可以共存，添加到玩家2');
                        // 加入玩家2的离子列表
                        player2Ions.push(ion);
                        player2Score++;
                        selectedIons.add(ion.formula);
                        updatePlayerIonsDisplay();
                        updateScoreDisplay();
                        markIonAsSelected(ion.formula);
                        gameStatusElement.textContent = '玩家2移入成功！';
                        gameStatusElement.style.color = '#27ae60';
                        console.log('玩家2移入成功:', ion.formula);
                    } else {
                        console.log('离子不能共存');
                        gameStatusElement.textContent = '玩家2移入失败，离子不能共存！轮到玩家1移动。';
                        gameStatusElement.style.color = '#e74c3c';
                    }
                    
                    // 检查是否达到最大移动次数
                    if (player1MoveCount >= maxMoveCount && player2MoveCount >= maxMoveCount) {
                        endGame();
                    }
                }
    } catch (error) {
        console.error('拖拽数据解析错误:', error);
        gameStatusElement.textContent = '数据解析错误！';
        gameStatusElement.style.color = '#e74c3c';
    }
    console.log('拖拽放置事件处理完成');
}

// 更新玩家离子显示
function updatePlayerIonsDisplay() {
    // 更新玩家1的离子显示
    player1IonsElement.innerHTML = '';
    player1Ions.forEach(ion => {
        const ionElement = document.createElement('div');
        ionElement.className = 'player-ion';
        ionElement.innerHTML = `
            <span class="ion-symbol">${ion.symbol}</span>
            <span class="ion-name">${ion.name}</span>
        `;
        player1IonsElement.appendChild(ionElement);
    });
    
    // 更新玩家2的离子显示
    player2IonsElement.innerHTML = '';
    player2Ions.forEach(ion => {
        const ionElement = document.createElement('div');
        ionElement.className = 'player-ion';
        ionElement.innerHTML = `
            <span class="ion-symbol">${ion.symbol}</span>
            <span class="ion-name">${ion.name}</span>
        `;
        player2IonsElement.appendChild(ionElement);
    });
}

// 更新得分显示
function updateScoreDisplay() {
    player1ScoreElement.textContent = `粒子数: ${player1Score}`;
    player2ScoreElement.textContent = `粒子数: ${player2Score}`;
    player1CountElement.textContent = `玩家1: ${player1Score}`;
    player2CountElement.textContent = `玩家2/AI: ${player2Score}`;
}

// 开始倒计时
function startTimer() {
    clearInterval(timerInterval);
    timer = 60;
    timerElement.textContent = timer;
    timerDisplayElement.textContent = `时间: ${timer}秒`;
    
    timerInterval = setInterval(() => {
        timer--;
        timerElement.textContent = timer;
        timerDisplayElement.textContent = `时间: ${timer}秒`;
        
        if (timer <= 0) {
            clearInterval(timerInterval);
            endGame();
        }
    }, 1000);
}

// 开始单人游戏
function startSinglePlayerGame() {
    currentMode = 'single';
    // 初始化游戏状态
    gameStarted = true;
    player1Ions = [];
    player2Ions = [];
    selectedIons = new Set();
    player1Score = 0;
    player2Score = 0;
    player1MoveCount = 0;
    player2MoveCount = 0;
    
    // 先显示游戏界面
    gameScreen.classList.remove('hidden');
    modeSelection.classList.add('hidden');
    gameOver.classList.add('hidden');
    
    // 再初始化离子池（确保DOM元素已加载）
    setTimeout(() => {
        initIonPool();
        updatePlayerIonsDisplay();
        updateScoreDisplay();
        gameStatusElement.textContent = '游戏开始！';
        gameStatusElement.style.color = '#3498db';
        startTimer();
    }, 100);
}

// 开始双人游戏
function startTwoPlayerGame() {
    currentMode = 'two';
    // 初始化游戏状态
    gameStarted = true;
    player1Ions = [];
    player2Ions = [];
    selectedIons = new Set();
    player1Score = 0;
    player2Score = 0;
    player1MoveCount = 0;
    player2MoveCount = 0;
    
    // 先显示游戏界面
    gameScreen.classList.remove('hidden');
    modeSelection.classList.add('hidden');
    gameOver.classList.add('hidden');
    
    // 再初始化离子池（确保DOM元素已加载）
    setTimeout(() => {
        initIonPool();
        updatePlayerIonsDisplay();
        updateScoreDisplay();
        gameStatusElement.textContent = '游戏开始！';
        gameStatusElement.style.color = '#3498db';
        // 双人模式不启动计时器，只限制移动次数
        timerDisplayElement.textContent = `移动次数: 0/${maxMoveCount}`;
    }, 100);
}

// 结束游戏
function endGame() {
    gameStarted = false;
    clearInterval(timerInterval);
    
    // 计算得分和成就
    let winner = '';
    let resultText = '';
    
    if (player1Score > player2Score) {
        winner = 'player1';
        resultText = '恭喜玩家1获胜！';
        streak++;
        totalScore += 20;
    } else if (player2Score > player1Score) {
        winner = 'player2';
        resultText = '恭喜玩家2/AI获胜！';
        streak = 0;
    } else {
        resultText = '平局！';
    }
    
    // 显示游戏结束界面
    gameScreen.classList.add('hidden');
    gameOver.classList.remove('hidden');
    
    finalScoreElement.textContent = `玩家1: ${player1Score} 粒子\n玩家2/AI: ${player2Score} 粒子`;
    
    // 显示成就
    let achievementText = resultText;
    if (streak >= 5) {
        achievementText += '\n🎉 恭喜解锁"离子共存达人"徽章！';
    } else if (streak > 0) {
        achievementText += `\n连胜: ${streak} 局`;
    }
    if (winner === 'player1') {
        achievementText += `\n获得积分: 20\n总积分: ${totalScore}`;
    }
    achievementElement.textContent = achievementText;
    
    // 显示详细解析
    displayAnalysis();
}

// 显示详细解析
function displayAnalysis() {
    analysisElement.innerHTML = `
        <div class="analysis-section">
            <h5>玩家1选择的离子</h5>
            <div class="ion-list">
                ${player1Ions.map(ion => `<span class="player-ion">${ion.symbol} ${ion.name}</span>`).join('')}
            </div>
            <div class="analysis-text">
                ${player1Ions.length > 0 ? '这些离子之间可以共存' : '未选择任何离子'}
            </div>
        </div>
        <div class="analysis-section">
            <h5>玩家2/AI选择的离子</h5>
            <div class="ion-list">
                ${player2Ions.map(ion => `<span class="player-ion">${ion.symbol} ${ion.name}</span>`).join('')}
            </div>
            <div class="analysis-text">
                ${player2Ions.length > 0 ? '这些离子之间可以共存' : '未选择任何离子'}
            </div>
        </div>
        <div class="analysis-section">
            <h5>游戏总结</h5>
            <div class="analysis-text">
                本次游戏共选择了 ${selectedIons.size} 种离子，剩余 ${ions.length - selectedIons.size} 种离子未选择。
                ${player1Score > player2Score ? '玩家1在离子选择和共存判断方面表现出色！' : player2Score > player1Score ? '玩家2/AI在离子选择和共存判断方面表现出色！' : '双方表现相当，继续加油！'}
            </div>
        </div>
    `;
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
    gameOver.classList.add('hidden');
    modeSelection.classList.remove('hidden');
}

// 返回主菜单
function backToMain() {
    window.location.href = 'index.html';
}

// 事件监听器
singlePlayerBtn.addEventListener('click', startSinglePlayerGame);
twoPlayerBtn.addEventListener('click', startTwoPlayerGame);
backToMainBtn.addEventListener('click', backToMain);
playAgainBtn.addEventListener('click', playAgain);
backToMenuBtn.addEventListener('click', backToMenu);

// 启动游戏
console.log('高中化学粒子共存PK游戏初始化完成！');
initIonPool();
document.addEventListener('DOMContentLoaded', () => {
    const colorCodeElement = document.getElementById('colorCode');
    const changeColorBtn = document.getElementById('changeColorBtn');
    const clickCountElement = document.getElementById('clickCount');
    const bodyElement = document.body;
    let clickCount = 0;

    // 新增无聊功能元素
    const slowCounterElement = document.getElementById('slowCounter');
    const boringTextElement = document.getElementById('boringText');
    const movingSquare = document.getElementById('movingSquare');
    let slowCounter = 0;
    let squarePosition = 0;
    let squareDirection = 1; // 1 = right, -1 = left

    // 无聊语录库
    const boringQuotes = [
        "今天天气不错，就是有点无聊...",
        "你已经盯着屏幕看了5秒钟了",
        "这个方块一直在移动，有意思吗？",
        "数羊：1只羊，2只羊...",
        "为什么不做点有意义的事情呢？",
        "这个颜色看起来还挺舒服的",
        "时间过得真慢啊...",
        "你知道吗？这个网站真的很无聊",
        "继续点击吧，反正也没事做",
        "我在想，这个计数器有什么用？"
    ];

    // 缓慢计时器 (每5秒增加1)
    setInterval(() => {
        slowCounter++;
        slowCounterElement.textContent = slowCounter;
    }, 5000);

    // 移动方块动画
    function moveSquare() {
        const container = movingSquare.parentElement;
        const containerWidth = container.offsetWidth - movingSquare.offsetWidth;

        // 更新位置
        squarePosition += squareDirection * 2;

        // 边界检查
        if (squarePosition >= containerWidth) {
            squarePosition = containerWidth;
            squareDirection = -1;
        } else if (squarePosition <= 0) {
            squarePosition = 0;
            squareDirection = 1;
        }

        // 应用位置
        movingSquare.style.left = `${squarePosition}px`;
        requestAnimationFrame(moveSquare);
    }

    // 显示随机无聊语录
    function showRandomBoringText() {
        const randomIndex = Math.floor(Math.random() * boringQuotes.length);
        boringTextElement.textContent = boringQuotes[randomIndex];
    }

    // 启动方块移动动画
    moveSquare();

    // 自动缓慢变色背景 (每30秒)
    setInterval(updateBackgroundColor, 30000);

    // 无用按钮功能
    const uselessButton = document.getElementById('uselessButton');
    const uselessMessage = document.getElementById('uselessMessage');
    const uselessMessages = [
        "什么都没发生...",
        "我都说了没用的",
        "为什么还要点？",
        "真执着啊...",
        "放弃吧，不会有结果的"
    ];

    uselessButton.addEventListener('click', () => {
        const randomMsg = uselessMessages[Math.floor(Math.random() * uselessMessages.length)];
        uselessMessage.textContent = randomMsg;
        setTimeout(() => {
            uselessMessage.textContent = '';
        }, 2000);
    });

}); // 闭合DOMContentLoaded事件监听器

// 虚假加载按钮功能
    const loadingButton = document.getElementById('loadingButton');
    const loadingMessage = document.getElementById('loadingMessage');
    let isLoading = false;
    let loadingProgress = 0;
    let loadingInterval;

    loadingButton.addEventListener('click', () => {
        if (isLoading) return;

        isLoading = true;
        loadingProgress = 0;
        loadingButton.disabled = true;
        loadingButton.innerHTML = '<i class="fa fa-circle-o-notch fa-spin mr-2"></i>优化中...';
        loadingMessage.textContent = '正在准备优化...';

        loadingInterval = setInterval(() => {
            loadingProgress += Math.random() * 5;
            if (loadingProgress > 98) loadingProgress = 98; // 永远不会完成
            loadingMessage.textContent = `优化进度: ${loadingProgress.toFixed(1)}% (请勿关闭窗口)`;
        }, 1500);
    });

    // 虚假文本保存功能
    const textInput = document.getElementById('uselessTextInput');
    const saveButton = document.getElementById('saveTextButton');
    const saveMessage = document.getElementById('saveMessage');
    const saveResponses = [
        "保存成功！(但实际上没有)",
        "文本已存储在临时内存中...",
        "保存完成，刷新页面后丢失",
        "数据已保存到虚无空间",
        "恭喜，你的文本已被遗忘"
    ];

    saveButton.addEventListener('click', () => {
        if (!textInput.value.trim()) {
            saveMessage.textContent = "请输入内容再保存...";
            setTimeout(() => saveMessage.textContent = '', 2000);
            return;
        }
        const randomResponse = saveResponses[Math.floor(Math.random() * saveResponses.length)];
        saveMessage.textContent = randomResponse;
        setTimeout(() => saveMessage.textContent = '', 3000);
    });

    // 虚假深色模式切换
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeMessage = document.getElementById('darkModeMessage');
    const darkModeResponses = [
        "深色模式已启用！(视觉效果未变化)",
        "浅色模式已启用！(其实没变)",
        "主题切换成功！(心理作用)",
        "正在应用设置...(永远不会完成)",
        "系统提示：此功能仅为装饰"
    ];

    darkModeToggle.addEventListener('change', () => {
        const randomResponse = darkModeResponses[Math.floor(Math.random() * darkModeResponses.length)];
        darkModeMessage.textContent = randomResponse;
        setTimeout(() => darkModeMessage.textContent = '', 3000);
    });

    // 虚假搜索功能
    const searchInput = document.getElementById('fakeSearchInput');
    const searchButton = document.getElementById('fakeSearchButton');
    const searchMessage = document.getElementById('searchMessage');
    const searchResponses = [
        "搜索中...(其实什么都没做)",
        "未找到相关结果",
        "服务器无响应，请重试",
        "搜索词太长，请简化",
        "该功能正在维护中"
    ];

    function performFakeSearch() {
        const query = searchInput.value.trim();
        if (!query) {
            searchMessage.textContent = "请输入搜索内容...";
            setTimeout(() => searchMessage.textContent = '', 2000);
            return;
        }

        const randomResponse = searchResponses[Math.floor(Math.random() * searchResponses.length)];
        searchMessage.textContent = randomResponse;
        setTimeout(() => searchMessage.textContent = '', 3000);
    }

    searchButton.addEventListener('click', performFakeSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performFakeSearch();
    });

    // 反向进度条功能
    const reverseProgressBar = document.getElementById('reverseProgressBar');
    const progressButton = document.getElementById('progressButton');
    const progressMessage = document.getElementById('progressMessage');
    let progressPercentage = 100;

    const progressMessages = [
        "进度减少成功！离目标更远了",
        "为什么要这样做？",
        "进度：${progressPercentage.toFixed(1)}%",
        "目标越来越远...",
        "你正在浪费时间"
    ];

    progressButton.addEventListener('click', () => {
        // 每次点击减少1-5%的进度
        const decreaseAmount = Math.random() * 5 + 1;
        progressPercentage = Math.max(progressPercentage - decreaseAmount, 0);
        reverseProgressBar.style.width = `${progressPercentage}%`;

        // 显示随机消息
        const randomMsg = progressMessages[Math.floor(Math.random() * progressMessages.length)]
            .replace('${progressPercentage.toFixed(1)}', progressPercentage.toFixed(1));
        progressMessage.textContent = randomMsg;
        setTimeout(() => progressMessage.textContent = '', 3000);
    });

    // 超延迟按钮功能
    const delayedButton = document.getElementById('delayedButton');
    const delayedMessage = document.getElementById('delayedMessage');
    const delayedResponses = [
        "你真有耐心！",
        "10秒过去了...",
        "这值得吗？",
        "按钮终于响应了！",
        "恭喜你完成了等待"
    ];

    // 自动消失笔记功能
    const notesTextarea = document.getElementById('disappearingNotes');
    const notesMessage = document.getElementById('notesMessage');
    let notesTimeout;

    // 千次点击挑战功能
    const thousandClickBtn = document.getElementById('thousandClickBtn');
    const clickCounter = document.getElementById('clickCounter');
    const clickChallengeMessage = document.getElementById('clickChallengeMessage');
    let clickCount = 0;
    let isChallengeActive = true;

    // 将所有初始化代码移至DOMContentLoaded事件监听器内
    document.addEventListener('DOMContentLoaded', () => {
        // 虚假文本保存功能
        const saveButton = document.getElementById('saveButton');
        const textInput = document.getElementById('textInput');
        const saveMessage = document.getElementById('saveMessage');

        const saveResponses = [
            '文本已保存，但实际上并没有',
            '保存成功！(数据将在刷新后丢失)',
            '系统提示：您的文本已被丢弃',
            '保存完成，虽然不知道保存到哪里了',
            '错误：保存功能尚未实现'
        ];

        saveButton.addEventListener('click', () => {
            if (!textInput.value.trim()) {
                saveMessage.textContent = '请输入内容后再保存（虽然保存了也没用）';
                setTimeout(() => saveMessage.textContent = '', 3000);
                return;
            }

            const randomResponse = saveResponses[Math.floor(Math.random() * saveResponses.length)];
            saveMessage.textContent = randomResponse;
            setTimeout(() => saveMessage.textContent = '', 3000);
        });

        // 虚假暗模式切换
        const darkModeToggle = document.getElementById('darkModeToggle');
        const darkModeMessage = document.getElementById('darkModeMessage');

        const darkModeResponses = [
            '暗模式已启用，但界面看起来没变化',
            '系统提示：亮色模式更护眼',
            '切换失败：此功能仅为装饰',
            '暗模式？这网站只有一种模式',
            '设置已保存，但不会生效'
        ];

        darkModeToggle.addEventListener('change', () => {
            const randomResponse = darkModeResponses[Math.floor(Math.random() * darkModeResponses.length)];
            darkModeMessage.textContent = randomResponse;
            setTimeout(() => darkModeMessage.textContent = '', 3000);
        });

        // 虚假搜索功能
        const searchInput = document.getElementById('searchInput');
        const searchButton = document.getElementById('searchButton');
        const searchMessage = document.getElementById('searchMessage');

        const searchResponses = [
            '搜索完成：未找到任何结果',
            '服务器无响应，搜索取消',
            '错误：搜索功能未实现',
            '找到 0 个结果（这很正常）',
            '搜索关键词过长，请简化'
        ];

        const performSearch = () => {
            if (!searchInput.value.trim()) {
                searchMessage.textContent = '请输入搜索内容（虽然搜了也白搜）';
                setTimeout(() => searchMessage.textContent = '', 3000);
                return;
            }

            const randomResponse = searchResponses[Math.floor(Math.random() * searchResponses.length)];
            searchMessage.textContent = randomResponse;
            setTimeout(() => searchMessage.textContent = '', 3000);
        };

        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });

        // 虚假系统更新通知
        const updateModal = document.getElementById('updateModal');
        const updateProgress = document.getElementById('updateProgress');
        const updateStatus = document.getElementById('updateStatus');
        const closeUpdateBtn = document.getElementById('closeUpdateBtn');
        let updateInterval;

        const updateStatuses = [
            '正在下载更新文件...',
            '验证更新完整性...',
            '准备安装更新...',
            '更新系统组件...',
            '配置系统设置...'
        ];

        // 随机时间显示更新通知（5-15分钟）
        const showUpdateNotification = () => {
            updateModal.classList.remove('hidden');
            updateProgress.style.width = '0%';
            let progress = 0;

            updateInterval = setInterval(() => {
                // 随机进展速度
                const progressSpeed = Math.random() * 0.5;
                progress += progressSpeed;

                // 偶尔重置进度
                if (progress > 70 && Math.random() > 0.85) {
                    progress = Math.random() * 30 + 40;
                    updateStatus.textContent = '更新遇到问题，正在重试...';
                } else if (Math.random() > 0.9) {
                    // 随机更改状态文本
                    const randomStatus = updateStatuses[Math.floor(Math.random() * updateStatuses.length)];
                    updateStatus.textContent = randomStatus;
                }

                // 永远不会达到100%
                if (progress > 98) progress = 98;
                updateProgress.style.width = `${progress}%`;
            }, 1000);
        };

        // 随机时间后显示更新通知
        const randomDelay = Math.floor(Math.random() * 10 * 60 * 1000) + 5 * 60 * 1000; // 5-15分钟
        setTimeout(showUpdateNotification, randomDelay);

        closeUpdateBtn.addEventListener('click', () => {
            updateModal.classList.add('hidden');
            clearInterval(updateInterval);
            // 一段时间后再次显示
            setTimeout(showUpdateNotification, randomDelay);
        });

        // 无限按钮生成器
        const buttonContainer = document.getElementById('buttonContainer');
        const createButton = () => {
            const newButton = document.createElement('button');
            newButton.className = 'px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition focus:outline-none focus:ring-1 focus:ring-gray-300';
            newButton.innerHTML = '<i class="fa fa-plus mr-1"></i>生成按钮';
            newButton.onclick = createButton;

            // 随机位置
            const left = Math.random() * 80 + 10;
            const top = Math.random() * 80 + 10;
            newButton.style.left = `${left}%`;
            newButton.style.top = `${top}%`;

            buttonContainer.appendChild(newButton);
        };

        // 初始按钮
        const initialButton = document.createElement('button');
        initialButton.className = 'px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition focus:outline-none focus:ring-1 focus:ring-gray-300';
        initialButton.innerHTML = '<i class="fa fa-plus mr-1"></i>生成按钮';
        initialButton.onclick = createButton;
        initialButton.style.left = '50%';
        initialButton.style.top = '50%';
        buttonContainer.appendChild(initialButton);

        // 超慢打字效果
        const slowTextarea = document.getElementById('slowTextarea');
        let slowTypingTimeout;

        slowTextarea.addEventListener('input', (e) => {
            clearTimeout(slowTypingTimeout);
            const currentValue = e.target.value;
            const cursorPosition = e.target.selectionStart;

            // 禁用输入
            slowTextarea.disabled = true;

            // 1秒后重新启用
            slowTypingTimeout = setTimeout(() => {
                slowTextarea.disabled = false;
                slowTextarea.focus();
                slowTextarea.setSelectionRange(cursorPosition, cursorPosition);
            }, 3000);
        });

        // 反向进度条
        const progressBar = document.getElementById('progressBar');
        const decreaseBtn = document.getElementById('decreaseBtn');
        const progressValue = document.getElementById('progressValue');
        const progressMessage = document.getElementById('progressMessage');
        let currentProgress = 100;

        const progressMessages = [
            '进度减少了呢...',
            '为什么要点击这个按钮？',
            '进度条：我在减少！',
            '这按钮好像反了...',
            '为什么要做这种无用功？'
        ];

        progressBar.style.width = `${currentProgress}%`;
        progressValue.textContent = `${currentProgress}%`;

        decreaseBtn.addEventListener('click', () => {
            // 随机减少1-5%
            const decreaseAmount = Math.floor(Math.random() * 5) + 1;
            currentProgress = Math.max(0, currentProgress - decreaseAmount);
            progressBar.style.width = `${currentProgress}%`;
            progressValue.textContent = `${currentProgress}%`;

            // 随机消息
            const randomMessage = progressMessages[Math.floor(Math.random() * progressMessages.length)];
            progressMessage.textContent = randomMessage;
            setTimeout(() => progressMessage.textContent = '', 3000);
        });

        // 延迟响应按钮
        const delayedButton = document.getElementById('delayedButton');
        const delayedMessage = document.getElementById('delayedMessage');
        let isDelayedButtonProcessing = false;

        const delayedResponses = [
            '终于响应了！',
            '等这么久值得吗？',
            '按钮：我刚刚在忙',
            '系统：这就是延迟的艺术',
            '为什么要等这么久？'
        ];

        delayedButton.addEventListener('click', () => {
            if (isDelayedButtonProcessing) return;

            isDelayedButtonProcessing = true;
            delayedButton.disabled = true;
            delayedButton.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i>处理中...';
            delayedMessage.textContent = '请等待10秒...';

            // 10秒后响应
            setTimeout(() => {
                const randomResponse = delayedResponses[Math.floor(Math.random() * delayedResponses.length)];
                delayedMessage.textContent = randomResponse;
                delayedButton.innerHTML = '延迟响应按钮';
                delayedButton.disabled = false;
                isDelayedButtonProcessing = false;

                // 3秒后清除消息
                setTimeout(() => delayedMessage.textContent = '', 3000);
            }, 10000);
        });

        // 自动消失笔记功能
        const notesTextarea = document.getElementById('disappearingNotes');
        const notesMessage = document.getElementById('notesMessage');
        let notesTimeout;

        notesTextarea.addEventListener('input', () => {
            // 清除之前的超时
            clearTimeout(notesTimeout);
            notesMessage.textContent = '正在输入... 15秒无活动将自动清除';

            // 设置新的超时
            notesTimeout = setTimeout(() => {
                notesTextarea.value = '';
                notesMessage.textContent = '内容已自动清除';

                // 3秒后清除消息
                setTimeout(() => notesMessage.textContent = '', 3000);
            }, 15000);
        });

        // 千次点击挑战功能
        const thousandClickBtn = document.getElementById('thousandClickBtn');
        const clickCounter = document.getElementById('clickCounter');
        const clickChallengeMessage = document.getElementById('clickChallengeMessage');
        let clickCount = 0;
        let isChallengeActive = true;

        const challengeMessages = [
            '加油！你已经点击了这么多次！',
            '为什么要做这种无意义的事？',
            '快了快了，就差999次了',
            '点击上瘾了吗？',
            '这按钮有什么魔力？',
            '恭喜！你浪费了不少时间！',
            '目标就在前方！（才怪）'
        ];

        const winMessages = [
            '恭喜！你赢了！...才怪，重新开始吧！',
            '你真有毅力！可惜没奖励。',
            '技术上来说，你完成了挑战！但系统忘了保存。',
            '🎉 恭喜！这是一个毫无意义的成就！',
            '你做到了！...然后呢？'
        ];

        thousandClickBtn.addEventListener('click', () => {
            if (!isChallengeActive) return;

            clickCount++;
            clickCounter.textContent = clickCount;

            // 随机重置计数
            if (clickCount > 500 && Math.random() > 0.95) {
                const previousCount = clickCount;
                clickCount = Math.floor(Math.random() * 200);
                clickCounter.textContent = clickCount;
                clickChallengeMessage.textContent = `哎呀！计数重置了！从${previousCount}变成了${clickCount}`;
                setTimeout(() => clickChallengeMessage.textContent = '', 3000);
                return;
            }

            // 接近目标时随机减少
            if (clickCount > 800 && Math.random() > 0.85) {
                const decreaseAmount = Math.floor(Math.random() * 100) + 50;
                clickCount = Math.max(800, clickCount - decreaseAmount);
                clickCounter.textContent = clickCount;
                clickChallengeMessage.textContent = `计数减少了${decreaseAmount}，继续努力！`;
                setTimeout(() => clickChallengeMessage.textContent = '', 3000);
                return;
            }

            // "完成"挑战
            if (clickCount >= 1000) {
                isChallengeActive = false;
                thousandClickBtn.disabled = true;
                thousandClickBtn.textContent = '已完成挑战';
                const randomWinMessage = winMessages[Math.floor(Math.random() * winMessages.length)];
                clickChallengeMessage.textContent = randomWinMessage;

                // 3秒后重置
                setTimeout(() => {
                    isChallengeActive = true;
                    thousandClickBtn.disabled = false;
                    thousandClickBtn.textContent = '点击我1000次';
                    clickCount = 0;
                    clickCounter.textContent = clickCount;
                    clickChallengeMessage.textContent = '挑战已重置，再来一次？';
                    setTimeout(() => clickChallengeMessage.textContent = '', 3000);
                }, 5000);
                return;
            }

            // 随机显示鼓励消息
            if (Math.random() > 0.7) {
                const randomMessage = challengeMessages[Math.floor(Math.random() * challengeMessages.length)];
                clickChallengeMessage.textContent = randomMessage;
                setTimeout(() => clickChallengeMessage.textContent = '', 3000);
            }
        });

        // 虚假系统优化功能
        const optimizeSystemBtn = document.getElementById('optimizeSystemBtn');
        const optimizationProgressBar = document.getElementById('optimizationProgressBar');
        const optimizationProgress = document.getElementById('optimizationProgress');
        const optimizationMessage = document.getElementById('optimizationMessage');
        let optimizationInterval;
        let currentOptimizationProgress = 0;
        let optimizationStep = 0;

        const optimizationStatuses = [
            '正在清理系统垃圾...',
            '优化启动项...',
            '释放内存空间...',
            '修复系统漏洞...',
            '提升系统性能...',
            '校准显示器颜色...',
            '优化网络连接...',
            '同步系统时间...'
        ];

        optimizeSystemBtn.addEventListener('click', () => {
            optimizeSystemBtn.disabled = true;
            optimizeSystemBtn.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i>优化中...';
            optimizationProgressBar.classList.remove('hidden');
            optimizationProgress.style.width = '0%';
            currentOptimizationProgress = 0;
            optimizationStep = 0;

            optimizationInterval = setInterval(() => {
                // 随机进展速度
                const progressSpeed = Math.random() * 0.5;
                currentOptimizationProgress += progressSpeed;
                optimizationStep++;

                // 偶尔重置进度
                if (currentOptimizationProgress > 70 && Math.random() > 0.85) {
                    currentOptimizationProgress = Math.random() * 30 + 40;
                    optimizationMessage.textContent = '优化遇到问题，正在重试...';
                } else if (optimizationStep % 15 === 0) {
                    // 随机更改状态文本
                    const randomStatus = optimizationStatuses[Math.floor(Math.random() * optimizationStatuses.length)];
                    optimizationMessage.textContent = randomStatus;
                }

                // 永远不会达到100%
                if (currentOptimizationProgress > 98) currentOptimizationProgress = 98;
                optimizationProgress.style.width = `${currentOptimizationProgress}%`;
            }, 1000);
        });

        // 反向操作按钮功能
        const increaseBtn = document.getElementById('increaseBtn');
        const reverseDecreaseBtn = document.getElementById('decreaseBtn');
        const reverseControlValue = document.getElementById('reverseControlValue');
        const reverseControlMessage = document.getElementById('reverseControlMessage');
        let controlValue = 0;

        const reverseMessages = [
            '操作成功！',
            '数值已更新',
            '系统响应中...',
            '为什么要这样做？',
            '这按钮好像反了...'
        ];

        increaseBtn.addEventListener('click', () => {
            controlValue--;
            reverseControlValue.textContent = controlValue;
            reverseControlMessage.textContent = reverseMessages[Math.floor(Math.random() * reverseMessages.length)];
            setTimeout(() => {
                reverseControlMessage.textContent = '试试看这两个按钮有什么用';
            }, 2000);
        });

        reverseDecreaseBtn.addEventListener('click', () => {
            controlValue++;
            reverseControlValue.textContent = controlValue;
            reverseControlMessage.textContent = reverseMessages[Math.floor(Math.random() * reverseMessages.length)];
            setTimeout(() => {
                reverseControlMessage.textContent = '试试看这两个按钮有什么用';
            }, 2000);
        });
    });
// 虚假系统优化功能
    const optimizeSystemBtn = document.getElementById('optimizeSystemBtn');
    const optimizationProgressBar = document.getElementById('optimizationProgressBar');
    const optimizationProgress = document.getElementById('optimizationProgress');
    const optimizationMessage = document.getElementById('optimizationMessage');
    let optimizationInterval;
    let currentOptimizationProgress = 0;
    let optimizationStep = 0;

    const optimizationStatuses = [
        '正在清理系统垃圾...',
        '优化启动项...',
        '释放内存空间...',
        '修复系统漏洞...',
        '提升系统性能...',
        '校准显示器颜色...',
        '优化网络连接...',
        '同步系统时间...'
    ];

    optimizeSystemBtn.addEventListener('click', () => {
        optimizeSystemBtn.disabled = true;
        optimizeSystemBtn.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i>优化中...';
        optimizationProgressBar.classList.remove('hidden');
        optimizationProgress.style.width = '0%';
        currentOptimizationProgress = 0;
        optimizationStep = 0;

        optimizationInterval = setInterval(() => {
            // 随机进展速度
            const progressSpeed = Math.random() * 0.5;
            currentOptimizationProgress += progressSpeed;
            optimizationStep++;

            // 偶尔重置进度
            if (currentOptimizationProgress > 70 && Math.random() > 0.85) {
                currentOptimizationProgress = Math.random() * 30 + 40;
                optimizationMessage.textContent = '优化遇到问题，正在重试...';
            } else if (optimizationStep % 15 === 0) {
                // 随机更改状态文本
                const randomStatus = optimizationStatuses[Math.floor(Math.random() * optimizationStatuses.length)];
                optimizationMessage.textContent = randomStatus;
            }

            // 永远不会达到100%
            if (currentOptimizationProgress > 98) currentOptimizationProgress = 98;
            optimizationProgress.style.width = `${currentOptimizationProgress}%`;
        }, 1000);
    });

    // 反向操作按钮功能
    const increaseBtn = document.getElementById('increaseBtn');
    const decreaseBtn = document.getElementById('decreaseBtn');
    const reverseControlValue = document.getElementById('reverseControlValue');
    const reverseControlMessage = document.getElementById('reverseControlMessage');
    let controlValue = 0;

    const reverseMessages = [
        '操作成功！',
        '数值已更新',
        '系统响应中...',
        '为什么要这样做？',
        '这按钮好像反了...'
    ];

    increaseBtn.addEventListener('click', () => {
        controlValue--;
        reverseControlValue.textContent = controlValue;
        reverseControlMessage.textContent = reverseMessages[Math.floor(Math.random() * reverseMessages.length)];
        setTimeout(() => {
            reverseControlMessage.textContent = '试试看这两个按钮有什么用';
        }, 2000);
    });

    decreaseBtn.addEventListener('click', () => {
        controlValue++;
        reverseControlValue.textContent = controlValue;
        reverseControlMessage.textContent = reverseMessages[Math.floor(Math.random() * reverseMessages.length)];
        setTimeout(() => {
            reverseControlMessage.textContent = '试试看这两个按钮有什么用';
        }, 2000);
    });

    // 移除重复声明，确保变量只声明一次
    const thousandClickBtnRef = typeof thousandClickBtn === 'undefined' ? document.getElementById('thousandClickBtn') : thousandClickBtn;
    thousandClickBtn.addEventListener('click', () => {
        if (!isChallengeActive) return;

        clickCount++;
        clickCounter.textContent = clickCount;
        thousandClickBtn.innerHTML = `<i class="fa fa-hand-pointer-o mr-2"></i>点击我 (${clickCount}/1000)`;

        // 接近目标时随机重置或减少计数
        if (clickCount > 900) {
            if (Math.random() > 0.7) {
                const resetAmount = Math.random() * 50 + 50;
                clickCount = Math.max(clickCount - resetAmount, 800);
                clickCounter.textContent = clickCount;
                thousandClickBtn.innerHTML = `<i class="fa fa-hand-pointer-o mr-2"></i>点击我 (${clickCount}/1000)`;
                clickChallengeMessage.textContent = `哎呀！手滑了，现在是${clickCount}次`;
                setTimeout(() => {
                    clickChallengeMessage.textContent = '点击1000次即可获胜！';
                }, 2000);
            } else if (clickCount >= 1000) {
                clickChallengeMessage.textContent = '恭喜！你赢了！...才怪，重新开始吧';
                setTimeout(() => {
                    clickCount = 0;
                    clickCounter.textContent = clickCount;
                    thousandClickBtn.innerHTML = `<i class="fa fa-hand-pointer-o mr-2"></i>点击我 (${clickCount}/1000)`;
                    clickChallengeMessage.textContent = '点击1000次即可获胜！';
                }, 3000);
            }
        } else if (clickCount % 100 === 0 && clickCount > 0) {
            const encouragementMessages = [
                `${clickCount}次了！继续加油！`,
                `已经${clickCount}/1000，不要放弃！`,
                `你真有毅力...`,
                `进度：${(clickCount/10).toFixed(0)}%`,
                `为什么要这样对自己？`
            ];
            clickChallengeMessage.textContent = encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)];
            setTimeout(() => {
                clickChallengeMessage.textContent = '点击1000次即可获胜！';
            }, 2000);
        }
    });

    notesTextarea.addEventListener('input', () => {
        // 清除之前的超时
        clearTimeout(notesTimeout);
        notesMessage.textContent = '内容将在15秒后消失...';

        // 设置新的超时
        notesTimeout = setTimeout(() => {
            notesTextarea.value = '';
            notesMessage.textContent = '内容已自动消失！';
            setTimeout(() => {
                notesMessage.textContent = '提示：内容将自动消失，无法保存';
            }, 3000);
        }, 15000); // 15秒后清除
    });

    delayedButton.addEventListener('click', () => {
        // 禁用按钮并显示等待状态
        delayedButton.disabled = true;
        delayedButton.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i>等待中...';
        delayedMessage.textContent = '请等待10秒...';

        // 10秒后才响应
        setTimeout(() => {
            const randomResponse = delayedResponses[Math.floor(Math.random() * delayedResponses.length)];
            delayedMessage.textContent = randomResponse;
            delayedButton.innerHTML = '<i class="fa fa-clock-o mr-2"></i>点击后等待10秒';
            delayedButton.disabled = false;

            // 3秒后清除消息
            setTimeout(() => delayedMessage.textContent = '', 3000);
        }, 10000); // 10秒延迟
    });

    // 虚假系统更新通知功能
    const updateNotification = document.getElementById('fakeUpdateNotification');
    const closeUpdateBtn = document.getElementById('closeUpdateBtn');
    const updateProgress = document.getElementById('updateProgress');
    const updateStatus = document.getElementById('updateStatus');
    let updateInterval;
    let updateStep = 0;

    // 随机显示更新通知 (5-15分钟)
    function scheduleFakeUpdate() {
        const delay = Math.random() * 600000 + 300000; // 5-15分钟
        setTimeout(() => showFakeUpdate(), delay);
    }

    function showFakeUpdate() {
        updateNotification.classList.remove('hidden');
        updateProgress.style.width = '0%';
        updateStatus.textContent = '准备中...';
        updateStep = 0;

        updateInterval = setInterval(() => {
            updateStep += Math.random() * 0.5;
            if (updateStep > 98) updateStep = 98; // 永远不会完成
            updateProgress.style.width = `${updateStep}%`;

            // 随机更新状态文本
            const statusTexts = [
                '正在验证更新包...',
                '正在下载组件...',
                '正在配置系统...',
                '正在优化性能...',
                '正在准备重启...'
            ];
            if (Math.random() > 0.9) {
                updateStatus.textContent = statusTexts[Math.floor(Math.random() * statusTexts.length)];
            }
        }, 3000);
    }

    closeUpdateBtn.addEventListener('click', () => {
        updateNotification.classList.add('hidden');
        clearInterval(updateInterval);
        // 关闭后一段时间再次显示
        scheduleFakeUpdate();
    });

    // 初始安排虚假更新
    scheduleFakeUpdate();

    // 无限按钮生成器
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'fixed top-4 left-4 z-40';
    document.body.appendChild(buttonContainer);

    function createButton() {
        const button = document.createElement('button');
        button.className = 'px-3 py-1 bg-white/80 backdrop-blur-sm rounded shadow text-xs m-1 hover:bg-white transition';
        button.textContent = '生成按钮';
        button.style.position = 'absolute';
        button.style.left = `${Math.random() * 200}px`;
        button.style.top = `${Math.random() * 200}px`;

        button.addEventListener('click', () => {
            createButton();
        });

        buttonContainer.appendChild(button);
    }

    // 创建初始按钮
    setTimeout(() => {
        createButton();
    }, 10000); // 10秒后出现

    // 超慢打字效果
    const slowTypingContainer = document.createElement('div');
    slowTypingContainer.className = 'fixed top-4 right-4 bg-white/80 backdrop-blur-sm p-3 rounded shadow-lg z-40 max-w-xs';
    slowTypingContainer.innerHTML = `
        <p class="text-sm text-gray-500 mb-2">超慢打字区</p>
        <textarea id="slowTypingArea" placeholder="在此输入文本..." class="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-primary" rows="3"></textarea>
        <p class="text-xs text-gray-400 mt-2">注意：打字延迟3秒/字符</p>
    `;

    // 生成随机十六进制颜色
    function generateRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // 更新背景颜色和显示
    function updateBackgroundColor() {
        const newColor = generateRandomColor();
        bodyElement.style.backgroundColor = newColor;
        colorCodeElement.textContent = newColor;
        colorCodeElement.style.color = getContrastColor(newColor);
        clickCount++;
        clickCountElement.textContent = clickCount;
        // 同时更新无聊语录
        showRandomBoringText();
        // 随机改变移动方块颜色
        movingSquare.style.backgroundColor = newColor;
        // 更新加载按钮颜色以保持一致性
        if (loadingButton) {
            loadingButton.style.backgroundColor = newColor;
            loadingButton.style.borderColor = newColor;
        }
    }

    // 根据背景色计算对比度文本色
    function getContrastColor(hexColor) {
        // 移除#号
        const color = hexColor.replace('#', '');
        // 转换为RGB
        const r = parseInt(color.substring(0, 2), 16);
        const g = parseInt(color.substring(2, 4), 16);
        const b = parseInt(color.substring(4, 6), 16);
        // 计算亮度
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        // 返回对比色
        return luminance > 0.5 ? '#000000' : '#FFFFFF';
    }

    // 按钮点击事件
    changeColorBtn.addEventListener('click', () => {
        // 显示玩笑提示消息
        const jokeMessage = document.createElement('div');
        jokeMessage.textContent = '被骗了吧，这是个假的，蛙趣';
        jokeMessage.className = 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-4 border-2 border-red-500 rounded shadow-lg z-50 text-lg font-bold';
        document.body.appendChild(jokeMessage);
        
        // 3秒后移除消息
        setTimeout(() => {
            document.body.removeChild(jokeMessage);
        }, 3000);
        
        // 继续执行颜色更新
        updateBackgroundColor();
    });

    // 点击页面任意位置事件
    bodyElement.addEventListener('click', (e) => {
        // 避免点击按钮时触发两次
        if (e.target !== changeColorBtn && !changeColorBtn.contains(e.target)) {
            updateBackgroundColor();
        }
    });
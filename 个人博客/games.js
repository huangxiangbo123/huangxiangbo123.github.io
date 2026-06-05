// ==================== 游戏中心 ====================
(function() {
    var games = {
        single: [
            { id: 'snake', name: '贪吃蛇', icon: '🐍' },
            { id: 'shooter', name: '枪战小游戏', icon: '🔫' }
        ],
        double: [
            { id: 'gomoku', name: '五子棋', icon: '⚫' },
            { id: 'tictactoe', name: '井字棋', icon: '❌' },
            { id: 'chess', name: '中国象棋', icon: '♟️' }
        ]
    };

    var currentGame = null;

    function init() {
        createModal();
        bindAvatarEvent();
    }

    function bindAvatarEvent() {
        var avatar = document.querySelector('.hero-avatar');
        if (!avatar) {
            setTimeout(bindAvatarEvent, 500);
            return;
        }
        avatar.addEventListener('dblclick', function(e) {
            e.preventDefault();
            e.stopPropagation();
            var overlay = document.getElementById('gameOverlay');
            if (overlay) {
                overlay.classList.add('show');
            }
        });
        avatar.style.cursor = 'pointer';
    }

    function createModal() {
        if (document.getElementById('gameOverlay')) return;
        
        var overlay = document.createElement('div');
        overlay.className = 'game-overlay';
        overlay.id = 'gameOverlay';
        
        var modal = document.createElement('div');
        modal.className = 'game-modal';
        modal.id = 'gameModal';
        
        modal.innerHTML = '' +
            '<div class="game-modal-header" id="gameModalHeader">' +
                '<span class="game-modal-title" id="gameModalTitle">🎮 游戏中心</span>' +
                '<button class="game-modal-close" id="gameModalClose">&times;</button>' +
            '</div>' +
            '<div class="game-modal-body">' +
                '<div id="gameList">' +
                    '<div class="game-category">' +
                        '<div class="game-category-title">🎯 单人游戏</div>' +
                        '<div class="game-list" id="singleGameList"></div>' +
                    '</div>' +
                    '<div class="game-category">' +
                        '<div class="game-category-title">👥 双人同屏游戏</div>' +
                        '<div class="game-list" id="doubleGameList"></div>' +
                    '</div>' +
                '</div>' +
                '<div class="game-play-area" id="gamePlayArea">' +
                    '<button class="game-back-btn" id="gameBackBtn">← 返回游戏列表</button>' +
                    '<div id="gameModeSelect" class="game-mode-select" style="display:none;">' +
                        '<button class="game-mode-btn active" data-mode="ai">人机对战</button>' +
                        '<button class="game-mode-btn" data-mode="pvp">本机双人</button>' +
                    '</div>' +
                    '<div class="game-canvas-wrap" id="gameCanvasWrap"></div>' +
                '</div>' +
            '</div>';
        
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
        
        overlay.addEventListener('click', function(e) {
            if (e.target === this) closeGameCenter();
        });
        document.getElementById('gameModalClose').addEventListener('click', closeGameCenter);
        document.getElementById('gameBackBtn').addEventListener('click', backToList);
        initDrag();
        renderGameList();
    }

    function renderGameList() {
        var singleHtml = '';
        games.single.forEach(function(g) {
            singleHtml += '<div class="game-card" data-game="' + g.id + '">' +
                '<div class="game-card-icon">' + g.icon + '</div>' +
                '<div class="game-card-name">' + g.name + '</div></div>';
        });
        document.getElementById('singleGameList').innerHTML = singleHtml;
        
        var doubleHtml = '';
        games.double.forEach(function(g) {
            doubleHtml += '<div class="game-card" data-game="' + g.id + '">' +
                '<div class="game-card-icon">' + g.icon + '</div>' +
                '<div class="game-card-name">' + g.name + '</div></div>';
        });
        document.getElementById('doubleGameList').innerHTML = doubleHtml;
        
        document.querySelectorAll('.game-card').forEach(function(card) {
            card.addEventListener('click', function() {
                openGame(this.getAttribute('data-game'));
            });
        });
    }

    function openGameCenter() {
        document.getElementById('gameOverlay').classList.add('show');
        backToList();
    }

    function closeGameCenter() {
        document.getElementById('gameOverlay').classList.remove('show');
        if (currentGame && currentGame.cleanup) currentGame.cleanup();
        currentGame = null;
    }

    function backToList() {
        document.getElementById('gameList').style.display = 'block';
        document.getElementById('gamePlayArea').classList.remove('show');
        document.getElementById('gameModeSelect').style.display = 'none';
        document.getElementById('gameCanvasWrap').innerHTML = '';
        document.getElementById('gameModalTitle').textContent = '🎮 游戏中心';
        if (currentGame && currentGame.cleanup) currentGame.cleanup();
        currentGame = null;
    }

    function openGame(gameId) {
        document.getElementById('gameList').style.display = 'none';
        document.getElementById('gamePlayArea').classList.add('show');
        var gameName = '';
        var hasMode = false;
        games.single.concat(games.double).forEach(function(g) {
            if (g.id === gameId) gameName = g.name;
        });
        if (['gomoku', 'tictactoe', 'chess'].indexOf(gameId) !== -1) {
            hasMode = true;
            document.getElementById('gameModeSelect').style.display = 'flex';
        }
        document.getElementById('gameModalTitle').textContent = '🎮 ' + gameName;
        
        switch(gameId) {
            case 'snake': initSnake(); break;
            case 'shooter': initShooter(); break;
            case 'gomoku': initGomoku('ai'); break;
            case 'tictactoe': initTicTacToe('ai'); break;
            case 'chess': initChess('ai'); break;
        }
        
        if (hasMode) {
            var modeBtns = document.querySelectorAll('.game-mode-btn');
            modeBtns.forEach(function(btn) {
                btn.onclick = function() {
                    modeBtns.forEach(function(b) { b.classList.remove('active'); });
                    this.classList.add('active');
                    var mode = this.getAttribute('data-mode');
                    document.getElementById('gameCanvasWrap').innerHTML = '';
                    if (currentGame && currentGame.cleanup) currentGame.cleanup();
                    switch(gameId) {
                        case 'gomoku': initGomoku(mode); break;
                        case 'tictactoe': initTicTacToe(mode); break;
                        case 'chess': initChess(mode); break;
                    }
                };
            });
        }
    }

    function initDrag() {
        var header = document.getElementById('gameModalHeader');
        var modal = document.getElementById('gameModal');
        var isDragging = false, startX, startY, startLeft, startTop;
        header.addEventListener('mousedown', function(e) {
            isDragging = true;
            startX = e.clientX; startY = e.clientY;
            var rect = modal.getBoundingClientRect();
            startLeft = rect.left; startTop = rect.top;
            modal.style.position = 'fixed';
            modal.style.left = startLeft + 'px';
            modal.style.top = startTop + 'px';
            modal.style.margin = '0';
        });
        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            modal.style.left = (startLeft + e.clientX - startX) + 'px';
            modal.style.top = (startTop + e.clientY - startY) + 'px';
        });
        document.addEventListener('mouseup', function() { isDragging = false; });
    }

    // ==================== 贪吃蛇 ====================
    function initSnake() {
        var canvas = document.createElement('canvas');
        canvas.width = 400; canvas.height = 400;
        document.getElementById('gameCanvasWrap').innerHTML = '';
        document.getElementById('gameCanvasWrap').appendChild(canvas);
        var ctx = canvas.getContext('2d');
        var gridSize = 20, snake = [{x:10,y:10}], food = null;
        var direction = 'right', nextDirection = 'right';
        var score = 0, gameLoop = null, gameOver = false;

        function generateFood() {
            food = { x: Math.floor(Math.random()*20), y: Math.floor(Math.random()*20) };
            for (var i = 0; i < snake.length; i++) {
                if (snake[i].x === food.x && snake[i].y === food.y) { generateFood(); return; }
            }
        }
        function draw() {
            ctx.fillStyle = '#f0f0f0'; ctx.fillRect(0,0,400,400);
            ctx.strokeStyle = '#e0e0e0';
            for (var i = 0; i <= 20; i++) { ctx.beginPath(); ctx.moveTo(i*20,0); ctx.lineTo(i*20,400); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0,i*20); ctx.lineTo(400,i*20); ctx.stroke(); }
            snake.forEach(function(s,idx) { ctx.fillStyle = idx===0?'#4CAF50':'#66BB6A'; ctx.fillRect(s.x*20,s.y*20,18,18); ctx.strokeStyle='#388E3C'; ctx.strokeRect(s.x*20,s.y*20,18,18); });
            if (food) { ctx.fillStyle='#f44336'; ctx.beginPath(); ctx.arc(food.x*20+10,food.y*20+10,8,0,Math.PI*2); ctx.fill(); }
            ctx.fillStyle='#333'; ctx.font='bold 16px Arial'; ctx.fillText('分数: '+score,10,25);
            if (gameOver) { ctx.fillStyle='rgba(0,0,0,0.7)'; ctx.fillRect(0,0,400,400); ctx.fillStyle='#fff'; ctx.font='bold 30px Arial'; ctx.textAlign='center'; ctx.fillText('游戏结束!',200,180); ctx.font='20px Arial'; ctx.fillText('分数: '+score,200,220); ctx.fillText('按空格键重新开始',200,260); ctx.textAlign='left'; }
        }
        function move() {
            if (gameOver) return;
            direction = nextDirection;
            var head = {x:snake[0].x, y:snake[0].y};
            switch(direction) { case 'up':head.y--;break; case 'down':head.y++;break; case 'left':head.x--;break; case 'right':head.x++;break; }
            if (head.x<0||head.x>=20||head.y<0||head.y>=20) { gameOver=true; draw(); return; }
            for (var i=0;i<snake.length;i++) { if (snake[i].x===head.x&&snake[i].y===head.y) { gameOver=true; draw(); return; } }
            snake.unshift(head);
            if (food&&head.x===food.x&&head.y===food.y) { score+=10; generateFood(); } else { snake.pop(); }
            draw();
        }
        function reset() { snake=[{x:10,y:10}]; direction='right'; nextDirection='right'; score=0; gameOver=false; generateFood(); draw(); }
        function handleKey(e) {
            if (e.key===' ') { e.preventDefault(); if(gameOver){reset();gameLoop=setInterval(move,150);} return; }
            switch(e.key) { case 'ArrowUp':case 'w':case 'W':if(direction!=='down')nextDirection='up';e.preventDefault();break; case 'ArrowDown':case 's':case 'S':if(direction!=='up')nextDirection='down';e.preventDefault();break; case 'ArrowLeft':case 'a':case 'A':if(direction!=='right')nextDirection='left';e.preventDefault();break; case 'ArrowRight':case 'd':case 'D':if(direction!=='left')nextDirection='right';e.preventDefault();break; }
        }
        document.addEventListener('keydown', handleKey);
        currentGame = { cleanup: function() { clearInterval(gameLoop); document.removeEventListener('keydown', handleKey); } };
        reset(); gameLoop = setInterval(move, 150);
    }

    // ==================== 枪战小游戏 ====================
    function initShooter() {
        var canvas = document.createElement('canvas');
        canvas.width = 500; canvas.height = 400;
        document.getElementById('gameCanvasWrap').innerHTML = '';
        document.getElementById('gameCanvasWrap').appendChild(canvas);
        var ctx = canvas.getContext('2d');
        var player = {x:250,y:350,width:40,height:40,speed:5};
        var bullets = [], enemies = [], score = 0, gameOver = false, keys = {}, gameLoop = null, enemyTimer = 0;

        function spawnEnemy() { enemies.push({x:Math.random()*470,y:-30,width:30,height:30,speed:1+Math.random()*2}); }
        function draw() {
            ctx.fillStyle='#1a1a2e'; ctx.fillRect(0,0,500,400);
            ctx.fillStyle='#fff'; for(var i=0;i<50;i++) ctx.fillRect(Math.random()*500,Math.random()*400,1,1);
            if (!gameOver) {
                ctx.fillStyle='#4CAF50'; ctx.fillRect(player.x,player.y,player.width,player.height);
                ctx.fillStyle='#388E3C'; ctx.fillRect(player.x+15,player.y-10,10,10);
                bullets.forEach(function(b){ctx.fillStyle='#FFEB3B';ctx.fillRect(b.x,b.y,4,10);});
                enemies.forEach(function(e){ctx.fillStyle='#f44336';ctx.fillRect(e.x,e.y,e.width,e.height);ctx.fillStyle='#d32f2f';ctx.fillRect(e.x+5,e.y+5,20,20);});
            }
            ctx.fillStyle='#fff'; ctx.font='bold 16px Arial'; ctx.fillText('分数: '+score,10,25);
            if (gameOver) { ctx.fillStyle='rgba(0,0,0,0.8)'; ctx.fillRect(0,0,500,400); ctx.fillStyle='#fff'; ctx.font='bold 30px Arial'; ctx.textAlign='center'; ctx.fillText('游戏结束!',250,180); ctx.font='20px Arial'; ctx.fillText('分数: '+score,250,220); ctx.fillText('按空格键重新开始',250,260); ctx.textAlign='left'; }
        }
        function update() {
            if (gameOver) return;
            if(keys['ArrowLeft']||keys['a']||keys['A']) player.x=Math.max(0,player.x-player.speed);
            if(keys['ArrowRight']||keys['d']||keys['D']) player.x=Math.min(460,player.x+player.speed);
            bullets.forEach(function(b){b.y-=8;}); bullets=bullets.filter(function(b){return b.y>0;});
            enemies.forEach(function(e){e.y+=e.speed;});
            enemyTimer++; if(enemyTimer>=60){spawnEnemy();enemyTimer=0;}
            for(var i=bullets.length-1;i>=0;i--){for(var j=enemies.length-1;j>=0;j--){if(bullets[i]&&enemies[j]&&bullets[i].x<enemies[j].x+enemies[j].width&&bullets[i].x+4>enemies[j].x&&bullets[i].y<enemies[j].y+enemies[j].height&&bullets[i].y+10>enemies[j].y){bullets.splice(i,1);enemies.splice(j,1);score+=10;break;}}}
            for(var k=0;k<enemies.length;k++){if(player.x<enemies[k].x+enemies[k].width&&player.x+player.width>enemies[k].x&&player.y<enemies[k].y+enemies[k].height&&player.y+player.height>enemies[k].y){gameOver=true;break;}}
            enemies=enemies.filter(function(e){return e.y<400;});
        }
        function gameStep(){update();draw();}
        function reset(){player.x=250;bullets=[];enemies=[];score=0;gameOver=false;enemyTimer=0;}
        function handleKeyDown(e){keys[e.key]=true;if(e.key===' '){e.preventDefault();if(gameOver)reset();else bullets.push({x:player.x+18,y:player.y-10});}}
        function handleKeyUp(e){keys[e.key]=false;}
        document.addEventListener('keydown',handleKeyDown); document.addEventListener('keyup',handleKeyUp);
        currentGame={cleanup:function(){clearInterval(gameLoop);document.removeEventListener('keydown',handleKeyDown);document.removeEventListener('keyup',handleKeyUp);}};
        reset(); gameLoop=setInterval(gameStep,1000/60);
    }

    // ==================== 五子棋 ====================
    function initGomoku(mode) {
        var size = 15;
        var cellSize = 32;
        var padding = 24;
        var canvas = document.createElement('canvas');
        canvas.width = padding * 2 + (size - 1) * cellSize;
        canvas.height = padding * 2 + (size - 1) * cellSize + 30;
        document.getElementById('gameCanvasWrap').innerHTML = '';
        document.getElementById('gameCanvasWrap').appendChild(canvas);
        var ctx = canvas.getContext('2d');

        var board = [];
        var currentPlayer = 1;
        var gameOver = false;
        var winLine = null;

        for (var i = 0; i < size; i++) {
            board[i] = [];
            for (var j = 0; j < size; j++) board[i][j] = 0;
        }

        function draw() {
            ctx.fillStyle = '#DEB887';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#8B7355';
            ctx.lineWidth = 1;
            for (var i = 0; i < size; i++) {
                ctx.beginPath();
                ctx.moveTo(padding + i * cellSize, padding);
                ctx.lineTo(padding + i * cellSize, padding + (size - 1) * cellSize);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(padding, padding + i * cellSize);
                ctx.lineTo(padding + (size - 1) * cellSize, padding + i * cellSize);
                ctx.stroke();
            }
            var stars = [[3,3],[3,11],[7,7],[11,3],[11,11]];
            stars.forEach(function(s) {
                ctx.fillStyle = '#8B7355';
                ctx.beginPath();
                ctx.arc(padding + s[0] * cellSize, padding + s[1] * cellSize, 4, 0, Math.PI * 2);
                ctx.fill();
            });
            for (var i = 0; i < size; i++) {
                for (var j = 0; j < size; j++) {
                    if (board[i][j] !== 0) {
                        var cx = padding + i * cellSize;
                        var cy = padding + j * cellSize;
                        ctx.beginPath();
                        ctx.arc(cx, cy, cellSize / 2 - 2, 0, Math.PI * 2);
                        if (board[i][j] === 1) {
                            ctx.fillStyle = '#000';
                            ctx.fill();
                        } else {
                            ctx.fillStyle = '#fff';
                            ctx.fill();
                            ctx.strokeStyle = '#ccc';
                            ctx.stroke();
                        }
                    }
                }
            }
            if (winLine) {
                ctx.strokeStyle = '#f44336';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(padding + winLine[0].x * cellSize, padding + winLine[0].y * cellSize);
                ctx.lineTo(padding + winLine[winLine.length - 1].x * cellSize, padding + winLine[winLine.length - 1].y * cellSize);
                ctx.stroke();
                ctx.lineWidth = 1;
            }
            ctx.fillStyle = '#333';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            var statusY = canvas.height - 10;
            if (gameOver) {
                var winner = winLine ? (board[winLine[0].x][winLine[0].y] === 1 ? '黑棋' : '白棋') : '平局';
                ctx.fillStyle = '#c00';
                ctx.fillText(winner + '获胜！点击重新开始', canvas.width / 2, statusY);
            } else {
                var turn = currentPlayer === 1 ? '黑棋' : '白棋';
                ctx.fillText(turn + '落子', canvas.width / 2, statusY);
            }
            ctx.textAlign = 'left';
        }

        function checkWin(x, y) {
            var directions = [{x: 1, y: 0}, {x: 0, y: 1}, {x: 1, y: 1}, {x: 1, y: -1}];
            var player = board[x][y];
            for (var d = 0; d < directions.length; d++) {
                var line = [{x: x, y: y}];
                for (var i = 1; i < 5; i++) {
                    var nx = x + directions[d].x * i;
                    var ny = y + directions[d].y * i;
                    if (nx >= 0 && nx < size && ny >= 0 && ny < size && board[nx][ny] === player) {
                        line.push({x: nx, y: ny});
                    } else break;
                }
                for (var i = 1; i < 5; i++) {
                    var nx = x - directions[d].x * i;
                    var ny = y - directions[d].y * i;
                    if (nx >= 0 && nx < size && ny >= 0 && ny < size && board[nx][ny] === player) {
                        line.push({x: nx, y: ny});
                    } else break;
                }
                if (line.length >= 5) {
                    winLine = line;
                    return true;
                }
            }
            return false;
        }

        function aiMove() {
            var bestScore = -1, bestX = -1, bestY = -1;
            for (var i = 0; i < size; i++) {
                for (var j = 0; j < size; j++) {
                    if (board[i][j] === 0) {
                        var score = evaluatePos(i, j);
                        if (score > bestScore) { bestScore = score; bestX = i; bestY = j; }
                    }
                }
            }
            if (bestX !== -1) {
                board[bestX][bestY] = 2;
                if (checkWin(bestX, bestY)) { gameOver = true; }
                else { currentPlayer = 1; }
                draw();
            }
        }

        function evaluatePos(x, y) {
            var score = 0;
            var directions = [{x: 1, y: 0}, {x: 0, y: 1}, {x: 1, y: 1}, {x: 1, y: -1}];
            for (var d = 0; d < directions.length; d++) {
                var countAI = 0, countPlayer = 0;
                for (var i = -4; i <= 4; i++) {
                    var nx = x + directions[d].x * i;
                    var ny = y + directions[d].y * i;
                    if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
                        if (board[nx][ny] === 2) countAI++;
                        else if (board[nx][ny] === 1) countPlayer++;
                    }
                }
                score += countAI * countAI * 2 + countPlayer * countPlayer;
            }
            var center = Math.floor(size / 2);
            score += (size - Math.abs(x - center) - Math.abs(y - center));
            return score;
        }

        function getPos(mx, my) {
            var x = Math.round((mx - padding) / cellSize);
            var y = Math.round((my - padding) / cellSize);
            if (x >= 0 && x < size && y >= 0 && y < size) {
                var cx = padding + x * cellSize;
                var cy = padding + y * cellSize;
                var dist = Math.sqrt((mx - cx) * (mx - cx) + (my - cy) * (my - cy));
                if (dist < cellSize / 2) return {x: x, y: y};
            }
            return null;
        }

        function handleClick(e) {
            var rect = canvas.getBoundingClientRect();
            var mx = e.clientX - rect.left;
            var my = e.clientY - rect.top;

            if (gameOver) {
                for (var i = 0; i < size; i++) { for (var j = 0; j < size; j++) board[i][j] = 0; }
                currentPlayer = 1; gameOver = false; winLine = null; draw(); return;
            }

            var pos = getPos(mx, my);
            if (!pos) return;
            var x = pos.x, y = pos.y;

            if (board[x][y] !== 0) return;

            board[x][y] = currentPlayer;
            if (checkWin(x, y)) { gameOver = true; draw(); return; }

            var full = true;
            for (var i = 0; i < size; i++) { for (var j = 0; j < size; j++) { if (board[i][j] === 0) { full = false; break; } } if (!full) break; }
            if (full) { gameOver = true; winLine = null; draw(); return; }

            currentPlayer = currentPlayer === 1 ? 2 : 1;
            draw();

            if (mode === 'ai' && currentPlayer === 2) {
                setTimeout(aiMove, 300);
            }
        }

        canvas.addEventListener('click', handleClick);
        currentGame = { cleanup: function() { canvas.removeEventListener('click', handleClick); } };
        draw();
    }

    // ==================== 井字棋 ====================
    function initTicTacToe(mode) {
        var canvas = document.createElement('canvas');
        canvas.width = 300; canvas.height = 340;
        document.getElementById('gameCanvasWrap').innerHTML = '';
        document.getElementById('gameCanvasWrap').appendChild(canvas);
        var ctx = canvas.getContext('2d');
        var board = [[0,0,0],[0,0,0],[0,0,0]];
        var currentPlayer = 1, gameOver = false, winner = null;

        function draw() {
            ctx.fillStyle='#f5f5f5'; ctx.fillRect(0,0,300,340);
            ctx.strokeStyle='#333'; ctx.lineWidth=3;
            for(var i=1;i<3;i++){ctx.beginPath();ctx.moveTo(i*100,10);ctx.lineTo(i*100,310);ctx.stroke();ctx.beginPath();ctx.moveTo(10,i*100+10);ctx.lineTo(290,i*100+10);ctx.stroke();}
            ctx.lineWidth=1;
            for(var i=0;i<3;i++){for(var j=0;j<3;j++){var cx=i*100+50,cy=j*100+60;if(board[i][j]===1){ctx.strokeStyle='#2196F3';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx-25,cy-25);ctx.lineTo(cx+25,cy+25);ctx.moveTo(cx+25,cy-25);ctx.lineTo(cx-25,cy+25);ctx.stroke();ctx.lineWidth=1;}else if(board[i][j]===2){ctx.strokeStyle='#f44336';ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,28,0,Math.PI*2);ctx.stroke();ctx.lineWidth=1;}}}
            ctx.fillStyle='#333';ctx.font='bold 16px Arial';ctx.textAlign='center';
            if(gameOver){if(winner===0)ctx.fillText('平局! 点击重新开始',150,330);else{var w=winner===1?'X':'O';ctx.fillText(w+'获胜! 点击重新开始',150,330);}}else{var t=currentPlayer===1?'X':'O';ctx.fillText(t+' 的回合',150,330);}
            ctx.textAlign='left';
        }
        function checkWinner(){for(var i=0;i<3;i++){if(board[i][0]!==0&&board[i][0]===board[i][1]&&board[i][1]===board[i][2])return board[i][0];}for(var j=0;j<3;j++){if(board[0][j]!==0&&board[0][j]===board[1][j]&&board[1][j]===board[2][j])return board[0][j];}if(board[0][0]!==0&&board[0][0]===board[1][1]&&board[1][1]===board[2][2])return board[0][0];if(board[2][0]!==0&&board[2][0]===board[1][1]&&board[1][1]===board[0][2])return board[2][0];for(var i=0;i<3;i++){for(var j=0;j<3;j++){if(board[i][j]===0)return -1;}}return 0;}
        function aiMove(){var best=-Infinity,bm=null;for(var i=0;i<3;i++){for(var j=0;j<3;j++){if(board[i][j]===0){board[i][j]=2;var s=minimax(board,0,false);board[i][j]=0;if(s>best){best=s;bm={x:i,y:j};}}}}if(bm){board[bm.x][bm.y]=2;var r=checkWinner();if(r!==-1){gameOver=true;winner=r;}else{currentPlayer=1;}}}
        function minimax(b,d,isMax){var r=checkWinner();if(r===2)return 10-d;if(r===1)return d-10;if(r===0)return 0;if(isMax){var bs=-Infinity;for(var i=0;i<3;i++){for(var j=0;j<3;j++){if(b[i][j]===0){b[i][j]=2;bs=Math.max(bs,minimax(b,d+1,false));b[i][j]=0;}}}return bs;}else{var bs=Infinity;for(var i=0;i<3;i++){for(var j=0;j<3;j++){if(b[i][j]===0){b[i][j]=1;bs=Math.min(bs,minimax(b,d+1,true));b[i][j]=0;}}}return bs;}}
        function handleClick(e){var rect=canvas.getBoundingClientRect();var mx=e.clientX-rect.left,my=e.clientY-rect.top;if(gameOver){board=[[0,0,0],[0,0,0],[0,0,0]];currentPlayer=1;gameOver=false;winner=null;draw();return;}var x=Math.floor(mx/100),y=Math.floor((my-10)/100);if(x>=0&&x<3&&y>=0&&y<3&&board[x][y]===0){board[x][y]=currentPlayer;var r=checkWinner();if(r!==-1){gameOver=true;winner=r;}else{currentPlayer=currentPlayer===1?2:1;if(mode==='ai'&&currentPlayer===2)setTimeout(aiMove,300);}draw();}}
        canvas.addEventListener('click',handleClick);
        currentGame={cleanup:function(){canvas.removeEventListener('click',handleClick);}};
        draw();
    }

    // ==================== 中国象棋 ====================
    function initChess(mode) {
        var canvas = document.createElement('canvas');
        var cellW = 40, cellH = 44;
        var padX = 35, padY = 35;
        canvas.width = padX * 2 + 8 * cellW;
        canvas.height = padY * 2 + 9 * cellH + 30;
        document.getElementById('gameCanvasWrap').innerHTML = '';
        document.getElementById('gameCanvasWrap').appendChild(canvas);
        var ctx = canvas.getContext('2d');

        var INIT = [
            ['車','馬','相','仕','帥','仕','相','馬','車'],
            ['  ','  ','  ','  ','  ','  ','  ','  ','  '],
            ['  ','砲','  ','  ','  ','  ','  ','砲','  '],
            ['兵','  ','兵','  ','兵','  ','兵','  ','兵'],
            ['  ','  ','  ','  ','  ','  ','  ','  ','  '],
            ['  ','  ','  ','  ','  ','  ','  ','  ','  '],
            ['卒','  ','卒','  ','卒','  ','卒','  ','卒'],
            ['  ','炮','  ','  ','  ','  ','  ','炮','  '],
            ['  ','  ','  ','  ','  ','  ','  ','  ','  '],
            ['車','馬','象','士','將','士','象','馬','車']
        ];

        var board = [], curPlayer = 'red', sel = null, over = false;

        function initBoard() {
            board = [];
            for (var i = 0; i < 10; i++) {
                board[i] = [];
                for (var j = 0; j < 9; j++) board[i][j] = INIT[i][j];
            }
        }

        function isRed(p) { return '帥仕相車馬砲兵'.indexOf(p) >= 0; }
        function isBlack(p) { return '將士象車馬炮卒'.indexOf(p) >= 0; }
        function color(p) { return isRed(p) ? 'red' : isBlack(p) ? 'black' : ''; }

        function draw() {
            var W = canvas.width, H = canvas.height;
            ctx.fillStyle = '#F5DEB3';
            ctx.fillRect(0, 0, W, H);
            ctx.strokeStyle = '#6B4226';
            ctx.lineWidth = 1;
            for (var i = 0; i < 10; i++) {
                ctx.beginPath();
                ctx.moveTo(padX, padY + i * cellH);
                ctx.lineTo(padX + 8 * cellW, padY + i * cellH);
                ctx.stroke();
            }
            for (var j = 0; j < 9; j++) {
                if (j === 0 || j === 8) {
                    ctx.beginPath();
                    ctx.moveTo(padX + j * cellW, padY);
                    ctx.lineTo(padX + j * cellW, padY + 9 * cellH);
                    ctx.stroke();
                } else {
                    ctx.beginPath();
                    ctx.moveTo(padX + j * cellW, padY);
                    ctx.lineTo(padX + j * cellW, padY + 4 * cellH);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.moveTo(padX + j * cellW, padY + 5 * cellH);
                    ctx.lineTo(padX + j * cellW, padY + 9 * cellH);
                    ctx.stroke();
                }
            }
            ctx.beginPath();
            ctx.moveTo(padX + 3 * cellW, padY);       ctx.lineTo(padX + 5 * cellW, padY + 2 * cellH);
            ctx.moveTo(padX + 5 * cellW, padY);       ctx.lineTo(padX + 3 * cellW, padY + 2 * cellH);
            ctx.moveTo(padX + 3 * cellW, padY + 7 * cellH); ctx.lineTo(padX + 5 * cellW, padY + 9 * cellH);
            ctx.moveTo(padX + 5 * cellW, padY + 7 * cellH); ctx.lineTo(padX + 3 * cellW, padY + 9 * cellH);
            ctx.stroke();
            ctx.fillStyle = '#6B4226';
            ctx.font = 'bold 20px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('楚 河', padX + 2 * cellW, padY + 4.5 * cellH);
            ctx.fillText('漢 界', padX + 6 * cellW, padY + 4.5 * cellH);
            for (var i = 0; i < 10; i++) {
                for (var j = 0; j < 9; j++) {
                    var p = board[i][j];
                    if (p === '  ') continue;
                    var cx = padX + j * cellW, cy = padY + i * cellH;
                    ctx.beginPath();
                    ctx.arc(cx, cy, 17, 0, Math.PI * 2);
                    ctx.fillStyle = '#FAEBD7';
                    ctx.fill();
                    ctx.strokeStyle = '#8B6914';
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                    if (sel && sel.r === i && sel.c === j) {
                        ctx.strokeStyle = '#FF4500';
                        ctx.lineWidth = 3;
                        ctx.stroke();
                    }
                    ctx.fillStyle = isRed(p) ? '#CC0000' : '#000000';
                    ctx.font = 'bold 16px "Microsoft YaHei", sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(p, cx, cy);
                }
            }
            ctx.textBaseline = 'alphabetic';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            if (over) {
                ctx.fillStyle = '#CC0000';
                ctx.fillText('游戏结束！点击棋盘重新开始', W / 2, H - 10);
            } else {
                ctx.fillStyle = '#333';
                ctx.fillText(curPlayer === 'red' ? '红方走棋' : '黑方走棋', W / 2, H - 10);
            }
            ctx.textAlign = 'left';
        }

        function pathClear(fr, fc, tr, tc) {
            if (fr === tr) {
                var minC = Math.min(fc, tc), maxC = Math.max(fc, tc);
                for (var c = minC + 1; c < maxC; c++) if (board[fr][c] !== '  ') return false;
            } else if (fc === tc) {
                var minR = Math.min(fr, tr), maxR = Math.max(fr, tr);
                for (var r = minR + 1; r < maxR; r++) if (board[r][fc] !== '  ') return false;
            }
            return true;
        }

        function canMove(fr, fc, tr, tc) {
            var p = board[fr][fc], t = board[tr][tc];
            if (color(p) === color(t) && t !== '  ') return false;
            var dr = tr - fr, dc = tc - fc, ar = Math.abs(dr), ac = Math.abs(dc);
            switch (p) {
                case '車': return (dr === 0 || dc === 0) && pathClear(fr, fc, tr, tc);
                case '馬':
                    if (!((ar === 2 && ac === 1) || (ar === 1 && ac === 2))) return false;
                    if (ar === 2) { if (board[fr + dr / 2][fc] !== '  ') return false; }
                    else { if (board[fr][fc + dc / 2] !== '  ') return false; }
                    return true;
                case '相': case '象':
                    if (ar !== 2 || ac !== 2) return false;
                    if (isRed(p) && tr < 5) return false;
                    if (isBlack(p) && tr > 4) return false;
                    return board[fr + dr / 2][fc + dc / 2] === '  ';
                case '仕': case '士':
                    return ar === 1 && ac === 1 && tc >= 3 && tc <= 5 &&
                           (isRed(p) ? (tr >= 7 && tr <= 9) : (tr >= 0 && tr <= 2));
                case '帥': case '將':
                    if (ar + ac !== 1) return false;
                    return tc >= 3 && tc <= 5 &&
                           (isRed(p) ? (tr >= 7 && tr <= 9) : (tr >= 0 && tr <= 2));
                case '兵':
                    if (fr >= 5) return dr === -1 && dc === 0;
                    return dr <= 0 && ar + ac === 1;
                case '卒':
                    if (fr <= 4) return dr === 1 && dc === 0;
                    return dr >= 0 && ar + ac === 1;
                case '砲': case '炮':
                    if (dr !== 0 && dc !== 0) return false;
                    var cnt = 0;
                    if (fr === tr) { for (var c = Math.min(fc,tc)+1; c < Math.max(fc,tc); c++) if (board[fr][c] !== '  ') cnt++; }
                    else { for (var r = Math.min(fr,tr)+1; r < Math.max(fr,tr); r++) if (board[r][fc] !== '  ') cnt++; }
                    return t === '  ' ? cnt === 0 : cnt === 1;
            }
            return false;
        }

        function aiMove() {
            var moves = [], eats = [];
            for (var i = 0; i < 10; i++) for (var j = 0; j < 9; j++) {
                if (!isBlack(board[i][j])) continue;
                for (var ti = 0; ti < 10; ti++) for (var tj = 0; tj < 9; tj++) {
                    if (canMove(i, j, ti, tj)) {
                        var m = {fr: i, fc: j, tr: ti, tc: tj};
                        moves.push(m);
                        if (isRed(board[ti][tj])) eats.push(m);
                    }
                }
            }
            var chosen = null;
            if (eats.length) chosen = eats[Math.floor(Math.random() * eats.length)];
            else if (moves.length) chosen = moves[Math.floor(Math.random() * moves.length)];
            if (!chosen) return;
            var cap = board[chosen.tr][chosen.tc];
            board[chosen.tr][chosen.tc] = board[chosen.fr][chosen.fc];
            board[chosen.fr][chosen.fc] = '  ';
            if (cap === '帥') over = true;
            curPlayer = 'red';
            draw();
        }

        function handleClick(e) {
            var rect = canvas.getBoundingClientRect();
            var mx = e.clientX - rect.left, my = e.clientY - rect.top;
            var c = Math.round((mx - padX) / cellW);
            var r = Math.round((my - padY) / cellH);
            if (c < 0 || c > 8 || r < 0 || r > 9) return;
            if (over) { initBoard(); curPlayer = 'red'; sel = null; over = false; draw(); return; }
            var piece = board[r][c];
            if (sel) {
                if (color(piece) === curPlayer) { sel = {r: r, c: c}; draw(); return; }
                if (canMove(sel.r, sel.c, r, c)) {
                    var cap = board[r][c];
                    board[r][c] = board[sel.r][sel.c];
                    board[sel.r][sel.c] = '  ';
                    sel = null;
                    if (cap === '帥' || cap === '將') over = true;
                    curPlayer = curPlayer === 'red' ? 'black' : 'red';
                    draw();
                    if (mode === 'ai' && curPlayer === 'black' && !over) setTimeout(aiMove, 350);
                }
            } else {
                if (color(piece) === curPlayer) { sel = {r: r, c: c}; draw(); }
            }
        }

        canvas.addEventListener('click', handleClick);
        currentGame = { cleanup: function() { canvas.removeEventListener('click', handleClick); } };
        initBoard();
        draw();
    }

    // 初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

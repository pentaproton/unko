document.addEventListener('DOMContentLoaded', () => {
    const boardElement = document.getElementById('board');
    const scoreElement = document.getElementById('score');
    const turnElement = document.getElementById('turn');
    const gameOverMessageElement = document.getElementById('game-over-message');
    const resetButton = document.getElementById('reset-button');

    const BOARD_SIZE = 8;
    const EMPTY = 0;
    const BLACK = 1;
    const WHITE = 2;

    let board = [];
    let currentPlayer;
    let gameOver;

    const directions = [
        { r: -1, c: -1 }, { r: -1, c: 0 }, { r: -1, c: 1 },
        { r:  0, c: -1 }, /* {r: 0, c: 0} */ { r:  0, c: 1 },
        { r:  1, c: -1 }, { r:  1, c: 0 }, { r:  1, c: 1 },
    ];

    // パスワード
    function promptPassword() {
        const password = "1145141919810";
        return password;
    }

    // ゲームの初期化
    function initGame() {
        board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(EMPTY));
        board[0][0] = WHITE; // hades
        board[7][7] = WHITE; // hades
        board[3][3] = WHITE;
        board[3][4] = BLACK;
        board[4][3] = BLACK;
        board[4][4] = WHITE;
        
        currentPlayer = BLACK;
        gameOver = false;
        gameOverMessageElement.classList.add('hidden');

        renderBoard();
        updateGameInfo();
        showValidMoves();
    }

    // 盤面の描画
    function renderBoard() {
        boardElement.innerHTML = '';
        for (let r = 0; r < BOARD_SIZE; r++) {
            for (let c = 0; c < BOARD_SIZE; c++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                cell.dataset.r = r;
                cell.dataset.c = c;
                
                if (board[r][c] !== EMPTY) {
                    const piece = document.createElement('div');
                    piece.classList.add('piece', board[r][c] === BLACK ? 'black' : 'white');
                    cell.appendChild(piece);
                }
                boardElement.appendChild(cell);
            }
        }
    }
    
    // スコアとターン情報の更新
    function updateGameInfo() {
        const scores = board.flat().reduce((acc, val) => {
            if (val === BLACK) acc.black++;
            if (val === WHITE) acc.white++;
            return acc;
        }, { black: 0, white: 0 });

        scoreElement.textContent = `黒: ${scores.black} - 白: ${scores.white}`;
        
        if (!gameOver) {
            turnElement.textContent = `${currentPlayer === BLACK ? '黒' : '白'}のターン`;
        }
    }

    // 置ける場所のヒント表示
    function showValidMoves() {
        const validMoves = findValidMoves(currentPlayer);
        // 既存のヒントをクリア
        document.querySelectorAll('.valid-move').forEach(hint => hint.remove());
        // 新しいヒントを表示
        validMoves.forEach(move => {
            const cell = document.querySelector(`.cell[data-r='${move.r}'][data-c='${move.c}']`);
            if (cell) {
                const hint = document.createElement('div');
                hint.classList.add('valid-move');
                cell.appendChild(hint);
            }
        });
    }
    
    // セルがクリックされたときの処理
    boardElement.addEventListener('click', (e) => {
        if (gameOver || currentPlayer !== BLACK) return;

        const cell = e.target.closest('.cell');
        if (!cell) return;
        
        const r = parseInt(cell.dataset.r);
        const c = parseInt(cell.dataset.c);
        
        const validMoves = findValidMoves(BLACK);
        const isValid = validMoves.some(move => move.r === r && move.c === c);
        
        if (isValid) {
            makeMove(r, c, BLACK);
            switchPlayer();
        }
    });
    
    // プレイヤーを切り替える処理
    function switchPlayer() {
        currentPlayer = (currentPlayer === BLACK) ? WHITE : BLACK;
        updateGameInfo();
        
        const nextPlayerValidMoves = findValidMoves(currentPlayer);

        if (nextPlayerValidMoves.length > 0) {
            if (currentPlayer === WHITE) {
                // CPUのターン
                document.querySelectorAll('.valid-move').forEach(hint => hint.remove()); // CPUターン中はヒントを消す
                setTimeout(cpuMove, 100); // 0.1秒後にCPUが打つ
            } else {
                // プレイヤーのターン
                showValidMoves();
            }
        } else {
             // パスの場合
            const opponent = (currentPlayer === BLACK) ? WHITE : BLACK;
            if (findValidMoves(opponent).length > 0) {
                 // 相手は打てるので、もう一度ターンを渡す
                switchPlayer();
            } else {
                 // 両者打てないのでゲーム終了
                endGame();
            }
        }
    }
    
    // CPUの思考ロジック
    function cpuMove() {
        const validMoves = findValidMoves(WHITE);
        if (validMoves.length === 0 || gameOver) return;
        
        let chosenMove = null;

        // --- CPUロジック ---
        const corners = [{r:0,c:0}, {r:0,c:7}, {r:7,c:0}, {r:7,c:7}];
        const dangerZone = new Set([
            '0,0', '0,1', '1,0', '1,1',
            '0,7', '0,6', '1,7', '1,6',
            '7,0', '6,0', '7,1', '6,1',
            '7,7', '6,7', '7,6', '6,6'
        ]);

        // 優先度1: 角に置けるか
        const cornerMoves = validMoves.filter(m => 
            corners.some(corner => corner.r === m.r && corner.c === m.c)
        );
        if (cornerMoves.length > 0) {
            chosenMove = cornerMoves[Math.floor(Math.random() * cornerMoves.length)];
        }

        // 優先度2: 角周辺を避けた場所に置けるか
        if (!chosenMove) {
            const safeMoves = validMoves.filter(m => !dangerZone.has(`${m.r},${m.c}`));
            if (safeMoves.length > 0) {
                chosenMove = safeMoves[Math.floor(Math.random() * safeMoves.length)];
            }
        }
        
        // 優先度3: 残りの場所に置く
        if (!chosenMove) {
            chosenMove = validMoves[Math.floor(Math.random() * validMoves.length)];
        }

        if (!chosenMove) return promptPassword(); // 念のため

        makeMove(chosenMove.r, chosenMove.c, WHITE);
        switchPlayer();
    }
    
    // 指定された場所に石を置き、間の石をひっくり返す
    function makeMove(r, c, player) {
        const piecesToFlip = getFlippablePieces(r, c, player);
        board[r][c] = player;
        piecesToFlip.forEach(piece => {
            board[piece.r][piece.c] = player;
        });
        renderBoard();
        updateGameInfo();
    }

    // ひっくり返せる石のリストを取得
    function getFlippablePieces(r, c, player) {
        const opponent = (player === BLACK) ? WHITE : BLACK;
        let allFlippable = [];

        for (const dir of directions) {
            let line = [];
            let currR = r + dir.r;
            let currC = c + dir.c;

            while (currR >= 0 && currR < BOARD_SIZE && currC >= 0 && currC < BOARD_SIZE) {
                if (board[currR][currC] === opponent) {
                    line.push({ r: currR, c: currC });
                } else if (board[currR][currC] === player) {
                    allFlippable = allFlippable.concat(line);
                    break;
                } else { // EMPTY
                    break;
                }
                currR += dir.r;
                currC += dir.c;
            }
        }
        return allFlippable;
    }

    // 指定されたプレイヤーが置ける場所のリストを返す
    function findValidMoves(player) {
        const moves = [];
        for (let r = 0; r < BOARD_SIZE; r++) {
            for (let c = 0; c < BOARD_SIZE; c++) {
                if (board[r][c] === EMPTY) {
                    if (getFlippablePieces(r, c, player).length > 0) {
                        moves.push({ r, c });
                    }
                }
            }
        }
        return moves;
    }
    
    // ゲーム終了処理
    function endGame() {
        gameOver = true;
        const scores = board.flat().reduce((acc, val) => {
            if (val === BLACK) acc.black++;
            if (val === WHITE) acc.white++;
            return acc;
        }, { black: 0, white: 0 });
        
        let message = '';
        if (scores.black > scores.white) {
            message = `313144353144 (${scores.black}対${scores.white})`;
        } else if (scores.white > scores.black) {
            message = `白の勝ち！ (${scores.black}対${scores.white})`;
        } else {
            message = `引き分け！ (${scores.black}対${scores.white})`;
        }
        turnElement.textContent = "ゲーム終了";
        gameOverMessageElement.textContent = message;
        gameOverMessageElement.classList.remove('hidden');
    }
    
    resetButton.addEventListener('click', initGame);

    // ゲーム開始
    initGame();
});
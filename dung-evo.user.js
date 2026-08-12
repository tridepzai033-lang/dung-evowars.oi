// ==UserScript==
// @name         DUNG EVO WARS - MOVABLE MENU
// @namespace    DungEvoWars
// @version      3.0
// @description  Dung EvoWars movable control menu
// @author       Nguyen Dinh Phon
// @match        https://evowars.io/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // ==============================
    // TRẠNG THÁI
    // ==============================

    const state = {
        targetLine: false,
        hitbox: true,
        balaze: false,
        lowLevel: false,
        hunt: false,
        dodge: false,
        cooldown: true
    };

    // ==============================
    // TẠO MENU
    // ==============================

    function createMenu() {

        if (document.getElementById('dung-evo-menu')) {
            return;
        }

        const style = document.createElement('style');

        style.textContent = `
            #dung-evo-menu {
                position: fixed;
                left: 30px;
                top: 100px;
                width: 270px;
                color: white;
                background:
                    linear-gradient(
                        145deg,
                        rgba(15,18,30,.98),
                        rgba(7,10,18,.98)
                    );
                border: 1px solid rgba(0,255,204,.7);
                border-radius: 15px;
                box-shadow:
                    0 12px 45px rgba(0,0,0,.75),
                    0 0 25px rgba(0,255,204,.15);
                z-index: 2147483647;
                font-family: Arial, sans-serif;
                overflow: hidden;
                user-select: none;
            }

            #dung-evo-header {
                height: 48px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 12px;
                cursor: move;
                background:
                    linear-gradient(
                        90deg,
                        rgba(0,255,204,.16),
                        rgba(90,70,255,.16)
                    );
                border-bottom:
                    1px solid rgba(255,255,255,.08);
            }

            #dung-evo-title {
                font-size: 14px;
                font-weight: 900;
            }

            #dung-evo-status {
                margin-top: 3px;
                font-size: 8px;
                color: #00ffcc;
            }

            .dung-head {
                display: flex;
                gap: 5px;
            }

            .dung-head button {
                width: 25px;
                height: 25px;
                border: 0;
                border-radius: 6px;
                color: white;
                background: rgba(255,255,255,.08);
                cursor: pointer;
                font-size: 14px;
                font-weight: bold;
            }

            .dung-head button:hover {
                background: rgba(0,255,204,.25);
            }

            #dung-evo-body {
                padding: 9px;
                max-height: 600px;
                overflow-y: auto;
            }

            .dung-section {
                margin-bottom: 8px;
            }

            .dung-section-title {
                color: #00ffcc;
                font-size: 9px;
                font-weight: 900;
                letter-spacing: 1px;
                padding: 4px 5px 6px;
            }

            .dung-row {
                min-height: 38px;
                margin-bottom: 5px;
                padding: 0 9px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                border-radius: 8px;
                background: rgba(255,255,255,.045);
                border: 1px solid rgba(255,255,255,.045);
            }

            .dung-row:hover {
                background: rgba(255,255,255,.075);
                border-color: rgba(0,255,204,.25);
            }

            .dung-name {
                font-size: 11px;
                font-weight: 700;
            }

            .dung-desc {
                margin-top: 2px;
                color: #718096;
                font-size: 8px;
            }

            .dung-switch {
                position: relative;
                width: 38px;
                height: 20px;
            }

            .dung-switch input {
                display: none;
            }

            .dung-slider {
                position: absolute;
                inset: 0;
                background: #293241;
                border-radius: 20px;
                cursor: pointer;
            }

            .dung-slider::before {
                content: "";
                position: absolute;
                width: 16px;
                height: 16px;
                left: 2px;
                top: 2px;
                background: #d5dbe5;
                border-radius: 50%;
                transition: .2s;
            }

            .dung-switch input:checked + .dung-slider {
                background: #00b894;
            }

            .dung-switch input:checked + .dung-slider::before {
                transform: translateX(18px);
                background: white;
            }

            .dung-cd-value {
                min-width: 48px;
                margin-right: 7px;
                padding: 4px 5px;
                border-radius: 5px;
                background: rgba(0,0,0,.45);
                color: #00ffcc;
                font-size: 10px;
                font-weight: 900;
                text-align: center;
            }

            .dung-footer {
                padding: 7px;
                text-align: center;
                font-size: 8px;
                color: #64748b;
                border-top:
                    1px solid rgba(255,255,255,.06);
            }

            #dung-reopen {
                display: none;
                position: fixed;
                left: 15px;
                top: 15px;
                width: 42px;
                height: 42px;
                border-radius: 10px;
                border: 1px solid #00ffcc;
                background: rgba(8,12,20,.96);
                color: #00ffcc;
                font-size: 18px;
                cursor: pointer;
                z-index: 2147483647;
            }
        `;

        document.head.appendChild(style);

        // ==============================
        // HTML MENU
        // ==============================

        const menu = document.createElement('div');

        menu.id = 'dung-evo-menu';

        menu.innerHTML = `
            <div id="dung-evo-header">

                <div>
                    <div id="dung-evo-title">
                        ⚡ DŨNG EVO MENU
                    </div>

                    <div id="dung-evo-status">
                        ● SYSTEM READY
                    </div>
                </div>

                <div class="dung-head">
                    <button id="dung-min">−</button>
                    <button id="dung-close">×</button>
                </div>

            </div>

            <div id="dung-evo-body">

                <div class="dung-section">

                    <div class="dung-section-title">
                        🎯 CONTROL
                    </div>

                    ${makeSwitch(
                        'dung-hunt',
                        '🎯 Tự săn',
                        'Target mode',
                        state.hunt
                    )}

                    ${makeSwitch(
                        'dung-dodge',
                        '🛡 Tự né',
                        'Dodge mode',
                        state.dodge
                    )}

                    ${makeSwitch(
                        'dung-lowlevel',
                        '🔎 Lọc cấp thấp',
                        'Low level filter',
                        state.lowLevel
                    )}

                </div>

                <div class="dung-section">

                    <div class="dung-section-title">
                        👁 VISUAL
                    </div>

                    ${makeSwitch(
                        'dung-balaze',
                        '🏹 Cung Balaze',
                        'Visual option',
                        state.balaze
                    )}

                    ${makeSwitch(
                        'dung-targetline',
                        '〽 Đường mục tiêu',
                        'Target line',
                        state.targetLine
                    )}

                    ${makeSwitch(
                        'dung-hitbox',
                        '▣ Khung Hitbox',
                        'Visual boxes',
                        state.hitbox
                    )}

                </div>

                <div class="dung-section">

                    <div class="dung-section-title">
                        ⏱ SYSTEM
                    </div>

                    <div class="dung-row">

                        <div>
                            <div class="dung-name">
                                ⏳ CD Countdown
                            </div>

                            <div class="dung-desc">
                                Display only
                            </div>
                        </div>

                        <div style="
                            display:flex;
                            align-items:center;
                        ">
                            <span
                                id="dung-cd-value"
                                class="dung-cd-value">
                                READY
                            </span>

                            <label class="dung-switch">
                                <input
                                    type="checkbox"
                                    id="dung-cd"
                                    ${state.cooldown ? 'checked' : ''}>

                                <span class="dung-slider"></span>
                            </label>
                        </div>

                    </div>

                </div>

            </div>

            <div class="dung-footer">
                🖱 Giữ tiêu đề để kéo • F8 bật/tắt
            </div>
        `;

        document.body.appendChild(menu);

        // ==============================
        // NÚT MỞ LẠI
        // ==============================

        const reopen = document.createElement('button');

        reopen.id = 'dung-reopen';
        reopen.textContent = '⚡';

        document.body.appendChild(reopen);

        // ==============================
        // HÀM BIND
        // ==============================

        function bind(id, key) {

            const input = document.getElementById(id);

            if (!input) return;

            input.addEventListener('change', function () {
                state[key] = this.checked;

                document.getElementById(
                    'dung-evo-status'
                ).textContent =
                    '● ' + key.toUpperCase() + ': ' +
                    (this.checked ? 'ON' : 'OFF');
            });
        }

        bind('dung-hunt', 'hunt');
        bind('dung-dodge', 'dodge');
        bind('dung-lowlevel', 'lowLevel');
        bind('dung-balaze', 'balaze');
        bind('dung-targetline', 'targetLine');
        bind('dung-hitbox', 'hitbox');
        bind('dung-cd', 'cooldown');

        // ==============================
        // THU NHỎ
        // ==============================

        let minimized = false;

        document.getElementById('dung-min')
            .addEventListener('click', function () {

                minimized = !minimized;

                document.getElementById(
                    'dung-evo-body'
                ).style.display =
                    minimized ? 'none' : 'block';

                this.textContent =
                    minimized ? '+' : '−';
            });

        // ==============================
        // ĐÓNG / MỞ
        // ==============================

        document.getElementById('dung-close')
            .addEventListener('click', function () {

                menu.style.display = 'none';
                reopen.style.display = 'block';
            });

        reopen.addEventListener('click', function () {

            menu.style.display = 'block';
            reopen.style.display = 'none';
        });

        // ==============================
        // KÉO MENU
        // ==============================

        const header =
            document.getElementById('dung-evo-header');

        let dragging = false;
        let offsetX = 0;
        let offsetY = 0;

        header.addEventListener('pointerdown', function (e) {

            if (e.target.tagName === 'BUTTON') return;

            dragging = true;

            const rect =
                menu.getBoundingClientRect();

            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;

            header.setPointerCapture(e.pointerId);
        });

        header.addEventListener('pointermove', function (e) {

            if (!dragging) return;

            let x = e.clientX - offsetX;
            let y = e.clientY - offsetY;

            const maxX =
                window.innerWidth - menu.offsetWidth;

            const maxY =
                window.innerHeight - menu.offsetHeight;

            x = Math.max(0, Math.min(x, maxX));
            y = Math.max(0, Math.min(y, maxY));

            menu.style.left = x + 'px';
            menu.style.top = y + 'px';
        });

        header.addEventListener('pointerup', function () {
            dragging = false;
        });

        // ==============================
        // F8
        // ==============================

        document.addEventListener('keydown', function (e) {

            if (e.key !== 'F8') return;

            e.preventDefault();

            const hidden =
                menu.style.display === 'none';

            menu.style.display =
                hidden ? 'block' : 'none';

            reopen.style.display =
                hidden ? 'none' : 'block';
        });

        // ==============================
        // CD HIỂN THỊ
        // ==============================

        setInterval(function () {

            const cd =
                document.getElementById('dung-cd-value');

            if (!cd) return;

            cd.textContent =
                state.cooldown ? 'READY' : 'OFF';

        }, 250);
    }

    // ==============================
    // TẠO SWITCH
    // ==============================

    function makeSwitch(id, name, desc, checked) {

        return `
            <div class="dung-row">

                <div>
                    <div class="dung-name">
                        ${name}
                    </div>

                    <div class="dung-desc">
                        ${desc}
                    </div>
                </div>

                <label class="dung-switch">

                    <input
                        type="checkbox"
                        id="${id}"
                        ${checked ? 'checked' : ''}>

                    <span class="dung-slider"></span>

                </label>

            </div>
        `;
    }

    // ==============================
    // KHỞI ĐỘNG
    // ==============================

    function start() {

        if (document.body) {
            createMenu();
        } else {
            setTimeout(start, 500);
        }
    }

    start();

})();

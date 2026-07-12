// ==UserScript==
// @name         Ultimate DevTools Chaos Panel
// @namespace    https://github.com
// @version      1.0
// @description  The definitive web page chaos engine dashboard with toggles, inversions, and physics modifiers.
// @author       MilesNYC
// @match        *://*/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    const activeIntervals = [];
    const originalStates = new Map();

    const panel = document.createElement('div');
    panel.id = 'chaos-control-panel';
    panel.style.position = 'fixed';
    panel.style.bottom = '20px';
    panel.style.right = '20px';
    panel.style.zIndex = '999999';
    panel.style.backgroundColor = '#0d0211';
    panel.style.color = '#bd00ff';
    panel.style.padding = '15px';
    panel.style.borderRadius = '12px';
    panel.style.boxShadow = '0 0 25px #bd00ff';
    panel.style.fontFamily = '"Courier New", Courier, monospace';
    panel.style.display = 'flex';
    panel.style.flexDirection = 'column';
    panel.style.gap = '8px';
    panel.style.maxWidth = '250px';
    panel.style.border = '2px solid #bd00ff';

    const title = document.createElement('div');
    title.innerText = '🌌 CHAOS ENGINE v1.0';
    title.style.fontWeight = 'bold';
    title.style.textAlign = 'center';
    title.style.borderBottom = '1px solid #bd00ff';
    title.style.paddingBottom = '8px';
    title.style.marginBottom = '5px';
    title.style.textShadow = '0 0 10px #bd00ff';
    panel.appendChild(title);

    function createButton(text, clickFunction, isReset = false) {
        const btn = document.createElement('button');
        btn.innerText = text;
        btn.style.backgroundColor = isReset ? '#260000' : '#1a0026';
        btn.style.color = '#fff';
        btn.style.border = isReset ? '1px solid #ff0055' : '1px solid #bd00ff';
        btn.style.padding = '6px 12px';
        btn.style.borderRadius = '4px';
        btn.style.cursor = 'pointer';
        btn.style.fontSize = '11px';
        btn.style.textAlign = 'left';
        btn.style.transition = 'all 0.15s';
        
        btn.onmouseover = () => {
            btn.style.backgroundColor = isReset ? '#ff0055' : '#bd00ff';
            btn.style.color = '#000';
            btn.style.fontWeight = 'bold';
            btn.style.boxShadow = isReset ? '0 0 10px #ff0055' : '0 0 10px #bd00ff';
        };
        btn.onmouseout = () => {
            btn.style.backgroundColor = isReset ? '#260000' : '#1a0026';
            btn.style.color = '#fff';
            btn.style.fontWeight = 'normal';
            btn.style.boxShadow = 'none';
        };
        btn.onclick = clickFunction;
        panel.appendChild(btn);
    }

    function saveState(el) {
        if (!originalStates.has(el)) {
            originalStates.set(el, {
                position: el.style.position,
                left: el.style.left,
                top: el.style.top,
                width: el.style.width,
                transition: el.style.transition,
                transform: el.style.transform,
                src: el.src || null,
                fontFamily: el.style.fontFamily,
                text: el.innerText || null
            });
        }
    }
    // 4. Inject Core Chaos Features
    createButton('✍️ Edit Text', () => { 
        document.body.contentEditable = 'true'; 
        document.designMode = 'on'; 
    });
    
    createButton('🔄 Spin Images', () => { 
        document.querySelectorAll('img').forEach(img => { 
            saveState(img);
            img.style.transition = 'transform 2s'; 
            img.style.transform = 'rotate(360deg)'; 
        }); 
    });
    
    createButton('🪩 Disco Mode', () => { 
        const id = setInterval(() => { 
            document.body.style.background = `hsl(${Math.random() * 360}, 100%, 80%)`; 
        }, 500); 
        activeIntervals.push(id);
    });
    
    createButton('🙃 Flip Images', () => { 
        document.querySelectorAll('img').forEach(img => { 
            saveState(img);
            img.style.transform = 'rotate(180deg)'; 
        }); 
    });
    
    createButton('🐱 Cat Attack', () => { 
        document.querySelectorAll('img').forEach(img => { 
            saveState(img);
            img.src = `https://placecats.com{Math.random()}`; 
        }); 
    });
    
    createButton('💥 Blur Page', () => { 
        let blur = 0; 
        const id = setInterval(() => { 
            blur += 0.1; 
            document.body.style.filter = `blur(${blur}px)`; 
        }, 100); 
        activeIntervals.push(id);
    });
    
    createButton('🏃‍♂️ Runaway Links', () => {
        document.querySelectorAll('a').forEach(link => {
            saveState(link);
            link.style.position = 'relative'; 
            link.style.transition = 'all 0.1s ease'; 
            link.style.display = 'inline-block';
            link.addEventListener('mouseover', function runaway() {
                link.style.transform = `translate(${(Math.random() - 0.5) * 300}px, ${(Math.random() - 0.5) * 300}px)`;
            });
        });
    });
    
    createButton('🌓 Glitch Darkmode', () => {
        const currentFilter = document.documentElement.style.filter;
        if (currentFilter.includes('invert(1)')) {
            document.documentElement.style.filter = currentFilter.replace('invert(1) hue-rotate(180deg)', '');
        } else {
            document.documentElement.style.filter = 'invert(1) hue-rotate(180deg)';
        }
    });
    
    createButton('👻 Ghost Typing', () => {
        document.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('keydown', function ghost(e) {
                if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                    e.preventDefault(); 
                    const chars = '★☠☣☢☣⚙⚠☄⚔⚡🛑👾🤖💀👻'; 
                    const randomChar = chars.charAt(Math.floor(Math.random() * chars.length));
                    const start = field.selectionStart; 
                    const end = field.selectionEnd; 
                    const text = field.value;
                    field.value = text.substring(0, start) + randomChar + text.substring(end);
                    field.selectionStart = field.selectionEnd = start + randomChar.length;
                }
            });
        });
    });

    createButton('🪐 Gravity Physics', () => {
        const elements = document.querySelectorAll('p, h1, h2, h3, span, img, button, a');
        elements.forEach((el) => {
            saveState(el);
            const rect = el.getBoundingClientRect();
            el.style.position = 'fixed';
            el.style.left = rect.left + 'px';
            el.style.top = rect.top + 'px';
            el.style.width = rect.width + 'px';
            el.style.transition = 'top 1.5s cubic-bezier(0.6, -0.28, 0.735, 0.045), transform 1.5s';
            
            setTimeout(() => {
                el.style.top = (window.innerHeight - rect.height - Math.random() * 20) + 'px';
                el.style.transform = `rotate(${(Math.random() - 0.5) * 45}deg)`;
            }, 50);
        });
    });

    createButton('🔢 Matrix Math', () => {
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while (node = walk.nextNode()) {
            if (node.parentElement.tagName !== 'SCRIPT' && node.parentElement.tagName !== 'STYLE' && node.parentElement.id !== 'chaos-control-panel') {
                saveState(node.parentElement);
                node.nodeValue = node.nodeValue.replace(/\d+/g, () => {
                    const ops = ['√', 'π', '∫', '∑', 'Δ', 'μ'];
                    return `${ops[Math.floor(Math.random() * ops.length)]}(${Math.floor(Math.random() * 999)}x²)`;
                });
            }
        }
    });

    createButton('🫰 Thanos Snap', () => {
        const allElements = Array.from(document.querySelectorAll('body *:not(#chaos-control-panel):not(#chaos-control-panel *)'));
        const intervalId = setInterval(() => {
            if (allElements.length > 0) {
                const randomIndex = Math.floor(Math.random() * allElements.length);
                const target = allElements.splice(randomIndex, 1);
                if (target && target.style) {
                    saveState(target);
                    target.style.transition = 'all 0.8s ease';
                    target.style.opacity = '0';
                    target.style.transform = 'scale(0) rotate(90deg)';
                }
            } else {
                clearInterval(intervalId);
            }
        }, 150);
        activeIntervals.push(intervalId);
    });

    createButton('🚨 Ransomware Lock', () => {
        const overlay = document.createElement('div');
        overlay.className = 'chaos-ransom-lock';
        overlay.style.position = 'fixed';
        overlay.style.top = '0'; 
        overlay.style.left = '0';
        overlay.style.width = '100vw'; 
        overlay.style.height = '100vh';
        overlay.style.backgroundColor = '#ff0000';
        overlay.style.color = '#fff'; 
        overlay.style.zIndex = '9999999';
        overlay.style.display = 'flex'; 
        overlay.style.flexDirection = 'column';
        overlay.style.justifyContent = 'center'; 
        overlay.style.alignItems = 'center';
        overlay.style.fontFamily = 'monospace'; 
        overlay.style.fontSize = '24px';
        
        overlay.innerHTML = `
            <h1 style="font-size: 60px; margin-bottom: 20px;">🔒 SYSTEM LOCKED 🔒</h1>
            <p>Your browser data has been scrambled.</p>
            <p style="font-size: 16px; margin-top: 30px; color: #ddd;">(Press Ctrl + Shift + Q to safely bypass the lock and close this panel)</p>
        `;
        
        document.body.appendChild(overlay);
    });

  createButton('🚀 KickAss Asteroids', () => {
        // Fallback version flag required by the external game script engines
        window.KICKASSVERSION = '2.0';
        
        // Dynamically build and mount the remote game runtime loader script node
        const kickassScript = document.createElement('script');
        kickassScript.type = 'text/javascript';
        kickassScript.src = '//hi.kickassapp.com/kickass.js';
        
        // Inject the loader node into the live webpage body space
        document.body.appendChild(kickassScript);
        
        // Throw a quick alerts update to guide the player's controls
        alert('Spaceship deployed! Use ARROW KEYS to fly and SPACEBAR to fire!');
    });

    createButton('🔄 Reset Page Effects', () => {
        activeIntervals.forEach(clearInterval);
        activeIntervals.length = 0;

        document.body.contentEditable = 'false'; 
        document.designMode = 'off';
        document.body.style.background = '';
        document.body.style.filter = '';
        document.documentElement.style.filter = '';

        document.querySelectorAll('.chaos-ransom-lock').forEach(lock => lock.remove());

        originalStates.forEach((state, el) => {
            if (el && el.style) {
                el.style.position = state.position;
                el.style.left = state.left;
                el.style.top = state.top;
                el.style.width = state.width;
                el.style.transition = state.transition;
                el.style.transform = state.transform;
                el.style.fontFamily = state.fontFamily;
                el.style.filter = '';
                el.style.opacity = '1';
                if (state.src) el.src = state.src;
            }
        });
        originalStates.clear();
    }, true);

    document.body.appendChild(panel);

    window.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'h') {
            e.preventDefault(); e.stopPropagation();
            panel.style.display = (panel.style.display === 'none') ? 'flex' : 'none';
        }
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'q') {
            e.preventDefault(); e.stopPropagation();
            panel.remove();
            document.querySelectorAll('.chaos-ransom-lock').forEach(lock => lock.remove());
        }
    });
})();

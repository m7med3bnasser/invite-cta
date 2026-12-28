/*!
 * invite-cta.js — «عايز دعوة زي دي؟» block for invitation pages.
 * Drop it at the end of any invitation page with one line:
 *   <script src="https://m7med3bnasser.github.io/invite-cta/invite-cta.js" defer></script>
 * Optional overrides on the tag:
 *   <script src="..." data-phone="201211556757" data-message="..." data-kicker="..." data-line="..." data-button="..."></script>
 * or a global before it loads: window.INVITE_CTA = { phone: '...', message: '...' }
 * It inherits the host page's palette and Arabic type when those CSS variables exist
 * (--w-cream, --w-ink, --w-muted, --w-rose, --w-rose-line, --w-red, --w-border, --w-display, --w-body)
 * and falls back to the henna invitation colours when they do not.
 */
(function () {
    'use strict';

    var DEFAULTS = {
        phone: '201211556757',
        message: '\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064a\u0643\u0645\u060c \u0639\u0627\u064a\u0632 \u062f\u0639\u0648\u0629 \u0632\u064a \u0627\u0644\u0644\u064a \u0634\u0641\u062a\u0647\u0627. \u0647\u0628\u0639\u062a\u0644\u0643 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644.',
        kicker: '\u0639\u0627\u064a\u0632 \u062f\u0639\u0648\u0629 \u0632\u064a \u062f\u064a\u061f',
        line: '\u0628\u0646\u0639\u0645\u0644 \u062f\u0639\u0648\u0627\u062a \u062d\u0646\u0629 \u0648\u0641\u0631\u062d \u0628\u0627\u0644\u0634\u0643\u0644 \u062f\u0647\u060c \u0628\u0627\u0633\u0645\u0643\u0645 \u0648\u062a\u0641\u0627\u0635\u064a\u0644\u0643\u0645.',
        button: '\u0627\u0637\u0644\u0628 \u062f\u0639\u0648\u062a\u0643 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628',
        note: '',
        id: 'invite-cta'
    };

    var script = document.currentScript;
    var cfg = {};
    var key;
    for (key in DEFAULTS) { if (Object.prototype.hasOwnProperty.call(DEFAULTS, key)) cfg[key] = DEFAULTS[key]; }
    if (window.INVITE_CTA) { for (key in window.INVITE_CTA) { if (Object.prototype.hasOwnProperty.call(window.INVITE_CTA, key)) cfg[key] = window.INVITE_CTA[key]; } }
    if (script && script.dataset) {
        ['phone', 'message', 'kicker', 'line', 'button', 'note'].forEach(function (name) {
            if (script.dataset[name]) cfg[name] = script.dataset[name];
        });
    }

    function build() {
        if (document.getElementById(cfg.id)) return;
        var phone = String(cfg.phone).replace(/[^\d]/g, '');
        var href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(cfg.message);

        var style = document.createElement('style');
        style.textContent = [
            '.ic-block{background:var(--w-cream,#f8efe1);color:var(--w-ink,#3b2a2c);',
            'font-family:var(--w-body,"Amiri","Segoe UI",Tahoma,serif);direction:rtl;text-align:center;',
            'padding:30px 22px 46px;-webkit-text-size-adjust:100%;}',
            '.ic-block *{box-sizing:border-box;}',
            '.ic-inner{max-width:430px;margin:0 auto;padding:24px 20px 26px;',
            'border:1px solid var(--w-rose-line,rgba(168,118,127,.38));border-radius:3px;',
            'background:var(--w-card,#fdf7ef);}',
            '.ic-rule{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 auto 18px;max-width:200px;}',
            '.ic-rule span{display:block;height:1px;flex:1 1 auto;background:linear-gradient(90deg,transparent,var(--w-rose-line,rgba(168,118,127,.38)),transparent);}',
            '.ic-rule i{display:block;width:5px;height:5px;border:1px solid var(--w-rose,#a8767f);transform:rotate(45deg);}',
            '.ic-kicker{margin:0;font-family:var(--w-display,"Aref Ruqaa","Amiri",serif);font-weight:400;',
            'font-size:clamp(19px,5.4vw,24px);line-height:1.6;color:var(--w-red,#8f1d24);}',
            '.ic-line{margin:8px 0 0;font-size:15px;line-height:1.9;color:var(--w-muted,#7a6058);}',
            '.ic-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;margin-top:18px;',
            'padding:12px 22px;min-height:46px;border-radius:999px;background:var(--w-red,#8f1d24);',
            'color:#fdf7ef;text-decoration:none;font-family:var(--w-body,"Amiri","Segoe UI",Tahoma,serif);',
            'font-size:15.5px;line-height:1.4;border:1px solid var(--w-red,#8f1d24);',
            '-webkit-tap-highlight-color:transparent;}',
            '.ic-btn:hover,.ic-btn:focus-visible{background:var(--w-red-soft,#a63a3f);border-color:var(--w-red-soft,#a63a3f);}',
            '.ic-btn svg{width:18px;height:18px;flex:0 0 auto;fill:currentColor;}',
            '.ic-note{margin:10px 0 0;font-size:12.5px;line-height:1.8;color:var(--w-muted,#7a6058);}'
        ].join('');

        var wrap = document.createElement('section');
        wrap.className = 'ic-block';
        wrap.id = cfg.id;
        wrap.setAttribute('aria-label', '\u0637\u0644\u0628 \u062f\u0639\u0648\u0629 \u0645\u0634\u0627\u0628\u0647\u0629');

        var inner = document.createElement('div');
        inner.className = 'ic-inner';

        var rule = document.createElement('div');
        rule.className = 'ic-rule';
        rule.setAttribute('aria-hidden', 'true');
        rule.appendChild(document.createElement('span'));
        rule.appendChild(document.createElement('i'));
        rule.appendChild(document.createElement('span'));

        var kicker = document.createElement('p');
        kicker.className = 'ic-kicker';
        kicker.textContent = cfg.kicker;

        var line = document.createElement('p');
        line.className = 'ic-line';
        line.textContent = cfg.line;

        var btn = document.createElement('a');
        btn.className = 'ic-btn';
        btn.href = href;
        btn.target = '_blank';
        btn.rel = 'noopener';
        btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.1-.8 1-1 1.2-.4.2-.7.1a8.6 8.6 0 0 1-2.5-1.5 9.4 9.4 0 0 1-1.7-2.2c-.2-.3 0-.5.1-.6l.5-.6.3-.5v-.5l-1-2.3c-.2-.5-.4-.5-.6-.5h-.6a1.2 1.2 0 0 0-.8.4 3.3 3.3 0 0 0-1 2.4A5.8 5.8 0 0 0 6.9 12a13.2 13.2 0 0 0 5 4.4 16.6 16.6 0 0 0 1.7.6 4 4 0 0 0 1.8.1 3 3 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4z"/><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg><span></span>';
        btn.querySelector('span').textContent = cfg.button;

        inner.appendChild(rule);
        inner.appendChild(kicker);
        inner.appendChild(line);
        inner.appendChild(btn);
        if (cfg.note) {
            var note = document.createElement('p');
            note.className = 'ic-note';
            note.textContent = cfg.note;
            inner.appendChild(note);
        }
        wrap.appendChild(inner);

        var head = document.head || document.documentElement;
        head.appendChild(style);
        (document.body || document.documentElement).appendChild(wrap);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', build);
    } else {
        build();
    }
})();

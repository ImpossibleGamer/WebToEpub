"use strict";

parserFactory.register("wtr-lab.com", () => new WtrlabParser());

class WtrlabParser extends Parser {
    constructor() {
        super();
        this.minimumThrottle = 9000;
    }

    populateUIImpl() {
        document.getElementById("removeChapterNumberRow").hidden = false;
        document.getElementById("selectRetryLongerRow").hidden = false;  
    }

    getExtraStyleSheet() {
        return ""+
        ".tab-panel {\r"+
        "    flex: 1 1 0%;\r"+
        "    font-size: .875rem;\r"+
        "    line-height: 1.42857;\r"+
        "    outline-style: none;\r"+
        "}\r"+
        ".section-header {\r"+
        "    display: flex;\r"+
        "    align-items: center;\r"+
        "    justify-content: space-between;\r"+
        "    gap: 8px;\r"+
        "    margin-top: 16px;\r"+
        "    margin-bottom: 8px;\r"+
        "    padding-left: 10px;\r"+
        "    border-left: 2px solid #4288c9;\r"+
        "}\r"+
        ".section-title {\r"+
        "    flex: 1 1 0%;\r"+
        "    font-size: 1rem;\r"+
        "    line-height: 1.5;\r"+
        "    font-weight: 600;\r"+
        "}\r"+
        ".desc-toggle-row {\r"+
        "    display: flex;\r"+
        "    align-items: center;\r"+
        "    justify-content: space-between;\r"+
        "    margin-bottom: 8px;\r"+
        "}\r"+
        ".author-novels {\r"+
        "    margin-bottom: 12px;\r"+
        "}\r"+
        ".related-list {\r"+
        "    list-style: none;\r"+
        "    padding: 0;\r"+
        "    margin: 0;\r"+
        "    border: 1px solid #d4dadb;\r"+
        "    border-radius: .4rem;\r"+
        "    overflow: hidden;\r"+
        "}\r"+
        ".related-item {\r"+
        "    border-bottom: 1px solid #d4dadb;\r"+
        "}\r"+
        ".related-item:last-child {\r"+
        "    border-bottom-width: 0;\r"+
        "}\r"+
        ".related-item:nth-child(even) {\r"+
        "    background-color: rgba(0, 0, 0, .016);\r"+
        "}\r"+
        ".related-link {\r"+
        "    display: flex;\r"+
        "    align-items: center;\r"+
        "    gap: 10px;\r"+
        "    padding: 8px 14px;\r"+
        "    font-size: 13px;\r"+
        "    font-weight: 600;\r"+
        "    text-decoration: none !important;\r"+
        "    transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke;\r"+
        "    transition-timing-function: cubic-bezier(.4, 0, .2, 1);\r"+
        "    transition-duration: 150ms;\r"+
        "}\r"+
        ".related-link:hover {\r"+
        "    color: #4288c9;\r"+
        "}\r"+
        ".related-rank {\r"+
        "    font-size: 10px;\r"+
        "    font-weight: 700;\r"+
        "    line-height: 1;\r"+
        "    color: #ccc;\r"+
        "    min-width: 14px;\r"+
        "    text-align: right;\r"+
        "    flex-shrink: 0;\r"+
        "}\r"+
        ".related-link:hover .related-rank {\r"+
        "    color: rgba(66, 136, 201, .5);\r"+
        "}\r"+
        ".header-actions {\r"+
        "    display: flex;\r"+
        "    gap: 4px;\r"+
        "}\r"+
        ".header-btn {\r"+
        "    display: inline-flex;\r"+
        "    align-items: center;\r"+
        "    justify-content: center;\r"+
        "    flex-shrink: 0;\r"+
        "    height: 28px;\r"+
        "    gap: 4px;\r"+
        "    margin-left: 8px;\r"+
        "    padding-left: 10px;\r"+
        "    padding-right: 10px;\r"+
        "    font-size: .8rem;\r"+
        "    font-weight: 500;\r"+
        "    white-space: nowrap;\r"+
        "    cursor: pointer;\r"+
        "    user-select: none;\r"+
        "    outline-style: none;\r"+
        "    background-clip: padding-box;\r"+
        "    border: 1px solid #d4dadb;\r"+
        "    border-radius: .32rem;\r"+
        "    background-color: #fff;\r"+
        "    transition-property: all;\r"+
        "    transition-timing-function: cubic-bezier(.4, 0, .2, 1);\r"+
        "    transition-duration: 150ms;\r"+
        "}\r"+
        ".header-btn:hover {\r"+
        "    background-color: #dee6ed;\r"+
        "    color: #1b1d23;\r"+
        "}\r"+
        ".header-btn[aria-expanded=\"true\"] {\r"+
        "    background-color: #dee6ed;\r"+
        "    color: #1b1d23;\r"+
        "}\r"+
        ".header-btn:focus-visible {\r"+
        "    border-color: #4288c9;\r"+
        "    box-shadow: 0 0 0 3px rgba(66, 136, 201, .5);\r"+
        "}\r"+
        ".header-btn:disabled {\r"+
        "    pointer-events: none;\r"+
        "    opacity: .5;\r"+
        "}\r"+
        ".header-btn[aria-invalid=\"true\"] {\r"+
        "    border-color: #dc3545;\r"+
        "    box-shadow: 0 0 0 3px rgba(220, 53, 69, .2);\r"+
        "}\r"+
        ".header-btn svg {\r"+
        "    pointer-events: none;\r"+
        "    flex-shrink: 0;\r"+
        "}\r"+
        ".header-btn svg:not([class*=\"size-\"]) {\r"+
        "    width: 14px;\r"+
        "    height: 14px;\r"+
        "}\r"+
        ".header-btn:has([data-icon=\"inline-end\"]) {\r"+
        "    padding-right: 6px;\r"+
        "}\r"+
        ".header-btn:has([data-icon=\"inline-start\"]) {\r"+
        "    padding-left: 6px;\r"+
        "}\r"+
        "[data-slot=\"button-group\"] .header-btn {\r"+
        "    border-radius: .4rem;\r"+
        "}\r"+
        ".info-card {\r"+
        "    border: 1px solid #d4dadb;\r"+
        "    border-radius: .4rem;\r"+
        "    overflow: hidden;\r"+
        "    margin-bottom: 0;\r"+
        "}\r"+
        ".info-row {\r"+
        "    display: grid;\r"+
        "    grid-template-columns: 108px 1fr;\r"+
        "    align-items: center;\r"+
        "    column-gap: 10px;\r"+
        "    padding: 9px 14px;\r"+
        "    border-bottom: 1px solid #d4dadb;\r"+
        "}\r"+
        ".info-row:last-child {\r"+
        "    border-bottom-width: 0;\r"+
        "}\r"+
        ".info-row:nth-child(even) {\r"+
        "    background-color: rgba(0, 0, 0, .016);\r"+
        "}\r"+
        "@media (width < 400px) {\r"+
        "    .info-row {\r"+
        "        grid-template-columns: 1fr;\r"+
        "        gap: 2px;\r"+
        "        padding: 8px 12px;\r"+
        "    }\r"+
        "}\r"+
        ".info-label {\r"+
        "    font-size: 10.5px;\r"+
        "    font-weight: 700;\r"+
        "    line-height: 1.5rem;\r"+
        "    padding-top: 1px;\r"+
        "    text-transform: uppercase;\r"+
        "    letter-spacing: .07em;\r"+
        "    white-space: nowrap;\r"+
        "    color: #7d8283;\r"+
        "}\r"+
        ".info-label-icon {\r"+
        "    display: inline-flex;\r"+
        "    align-items: center;\r"+
        "    gap: 4px;\r"+
        "    font-size: 10.5px;\r"+
        "    font-weight: 700;\r"+
        "    line-height: 1.5rem;\r"+
        "    text-transform: uppercase;\r"+
        "    letter-spacing: .07em;\r"+
        "    white-space: nowrap;\r"+
        "    color: #7d8283;\r"+
        "}\r"+
        ".info-value {\r"+
        "    font-size: 13px;\r"+
        "    line-height: 1.625;\r"+
        "    overflow-wrap: break-word;\r"+
        "}\r"+
        ".info-value a {\r"+
        "    text-decoration: none;\r"+
        "    font-weight: 600;\r"+
        "}\r"+
        ".info-value a:hover {\r"+
        "    color: #4288c9;\r"+
        "}\r"+
        ".info-value-stack {\r"+
        "    font-size: 13px;\r"+
        "    line-height: 1.625;\r"+
        "    overflow-wrap: break-word;\r"+
        "    display: flex;\r"+
        "    flex-direction: column;\r"+
        "    gap: 1px;\r"+
        "}\r"+
        ".info-value-stack a {\r"+
        "    text-decoration: none;\r"+
        "    font-weight: 600;\r"+
        "}\r"+
        ".info-value-stack a:hover {\r"+
        "    color: #4288c9;\r"+
        "}\r"+
        ".info-value-wrap {\r"+
        "    font-size: 13px;\r"+
        "    line-height: 1.625;\r"+
        "    overflow-wrap: break-word;\r"+
        "    display: flex;\r"+
        "    flex-wrap: wrap;\r"+
        "    gap: 6px;\r"+
        "}\r"+
        ".title-list {\r"+
        "    margin: 0;\r"+
        "    padding-left: 0;\r"+
        "    list-style: none;\r"+
        "}\r"+
        ".title-list li {\r"+
        "    padding-top: 1px;\r"+
        "    padding-bottom: 1px;\r"+
        "    font-size: 13px;\r"+
        "}\r"+
        ".author-alt {\r"+
        "    font-size: .75rem;\r"+
        "    line-height: 1.33333;\r"+
        "    opacity: .65;\r"+
        "}\r"+
        ".user-link {\r"+
        "    position: relative;\r"+
        "    display: inline-flex;\r"+
        "    align-items: center;\r"+
        "    gap: 4px;\r"+
        "}\r"+
        ".user-level {\r"+
        "    margin-right: -4px;\r"+
        "}\r"+
        ".user-badge-wrap {\r"+
        "    position: relative;\r"+
        "    width: 24px;\r"+
        "    height: 24px;\r"+
        "    display: flex;\r"+
        "    align-items: center;\r"+
        "    justify-content: center;\r"+
        "}\r"+
        ".user-badge-icon {\r"+
        "    display: inline-flex;\r"+
        "    flex-shrink: 0;\r"+
        "    width: 20px;\r"+
        "    height: 20px;\r"+
        "}\r"+
        ".label-ticket-icon,\r"+
        ".patron-ticket-icon {\r"+
        "    display: inline-flex;\r"+
        "    flex-shrink: 0;\r"+
        "    width: 24px;\r"+
        "    height: 24px;\r"+
        "}\r"+
        ".rank-chip {\r"+
        "    display: inline-flex;\r"+
        "    flex-direction: column;\r"+
        "    align-items: center;\r"+
        "    min-width: 58px;\r"+
        "    padding: 5px 8px 4px;\r"+
        "    background-color: rgba(0, 0, 0, .03);\r"+
        "    border: 1px solid #d4dadb;\r"+
        "    border-radius: 7px;\r"+
        "    text-decoration: none;\r"+
        "    transition-property: border-color, background, box-shadow;\r"+
        "    transition-timing-function: cubic-bezier(.4, 0, .2, 1);\r"+
        "    transition-duration: 200ms;\r"+
        "}\r"+
        ".rank-chip:hover {\r"+
        "    border-color: #4288c9;\r"+
        "    background-color: rgba(66, 136, 201, .2);\r"+
        "    box-shadow: 0 2px 8px rgba(253, 126, 20, .12);\r"+
        "}\r"+
        ".rank-chip-label {\r"+
        "    font-size: 9px;\r"+
        "    font-weight: 700;\r"+
        "    line-height: 1.3;\r"+
        "    text-transform: uppercase;\r"+
        "    letter-spacing: .1em;\r"+
        "    color: #7d8283;\r"+
        "}\r"+
        ".rank-chip-value {\r"+
        "    font-size: .875rem;\r"+
        "    font-weight: 700;\r"+
        "    line-height: 1.4;\r"+
        "}\r"+
        ".patrons-header {\r"+
        "    display: flex;\r"+
        "    align-items: center;\r"+
        "    margin-top: 16px;\r"+
        "    margin-bottom: 6px;\r"+
        "    gap: 7px;\r"+
        "    padding-left: 10px;\r"+
        "    border-left: 2px solid #4288c9;\r"+
        "}\r"+
        ".patrons-crown {\r"+
        "    display: inline-flex;\r"+
        "    width: 18px;\r"+
        "    height: 18px;\r"+
        "    flex-shrink: 0;\r"+
        "}\r"+
        ".patrons-title {\r"+
        "    flex: 1 1 0%;\r"+
        "    font-size: 1rem;\r"+
        "    line-height: 1.5;\r"+
        "    font-weight: 600;\r"+
        "    color: #7d8283;\r"+
        "}\r"+
        ".tag-group {\r"+
        "    display: flex;\r"+
        "    flex-wrap: wrap;\r"+
        "    align-items: center;\r"+
        "    gap: 6px;\r"+
        "    padding: 9px 14px;\r"+
        "    border-bottom: 1px solid #d4dadb;\r"+
        "}\r"+
        ".tag-group:last-child {\r"+
        "    border-bottom-width: 0;\r"+
        "}\r"+
        ".tag-group:nth-child(even) {\r"+
        "    background-color: rgba(0, 0, 0, .016);\r"+
        "}\r"+
        ".tag-group-title {\r"+
        "    display: flex;\r"+
        "    align-items: center;\r"+
        "    width: 100%;\r"+
        "    gap: 6px;\r"+
        "    font-size: 10px;\r"+
        "    font-weight: 700;\r"+
        "    text-transform: uppercase;\r"+
        "    letter-spacing: .05em;\r"+
        "    color: #7d8283;\r"+
        "}\r"+
        ".tag-group-count {\r"+
        "    font-size: 9px;\r"+
        "    font-weight: 400;\r"+
        "    color: rgba(125, 130, 131, .6);\r"+
        "}\r"+
        ".tag-chip {\r"+
        "    display: inline-flex;\r"+
        "    align-items: center;\r"+
        "    text-transform: capitalize;\r"+
        "    font-size: .75rem;\r"+
        "    line-height: 1.33333;\r"+
        "    font-weight: 500;\r"+
        "    white-space: nowrap;\r"+
        "    padding: 2px 6px;\r"+
        "    border: 1px solid rgba(212, 218, 219, .7);\r"+
        "    border-radius: .25rem;\r"+
        "    transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke;\r"+
        "    transition-timing-function: cubic-bezier(.4, 0, .2, 1);\r"+
        "    transition-duration: 150ms;\r"+
        "}\r"+
        ".tag-chip:hover {\r"+
        "    background-color: rgba(222, 230, 237, .5);\r"+
        "    color: #212529;\r"+
        "    border-color: rgba(66, 136, 201, .5);\r"+
        "}\r"+
        ".tag-chip-featured {\r"+
        "    display: inline-flex;\r"+
        "    align-items: center;\r"+
        "    text-transform: capitalize;\r"+
        "    font-size: .75rem;\r"+
        "    line-height: 1.33333;\r"+
        "    white-space: nowrap;\r"+
        "    padding: 2px 6px;\r"+
        "    border: 1px solid;\r"+
        "    border-radius: .25rem;\r"+
        "    transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke;\r"+
        "    transition-timing-function: cubic-bezier(.4, 0, .2, 1);\r"+
        "    transition-duration: 150ms;\r"+
        "}\r"+
        ".male-pro {\r"+
        "    border-color: rgba(96, 165, 250, .5);\r"+
        "    color: #2563eb;\r"+
        "    font-weight: 600;\r"+
        "}\r"+
        ".male-pro:hover {\r"+
        "    background-color: rgba(219, 234, 254, .7);\r"+
        "}\r"+
        ".female-pro {\r"+
        "    border-color: rgba(244, 114, 182, .5);\r"+
        "    color: #db2777;\r"+
        "    font-weight: 600;\r"+
        "}\r"+
        ".female-pro:hover {\r"+
        "    background-color: rgba(252, 231, 243, .7);\r"+
        "}\r"+
        ".desc-wrap {\r"+
        "    font-size: 14px;\r"+
        "}\r"+
        ".desc-wrap .swap {\r"+
        "    cursor: pointer;\r"+
        "    z-index: 2;\r"+
        "    font-weight: 700;\r"+
        "    text-decoration: underline;\r"+
        "    position: relative;\r"+
        "}\r"+
        ".series-list .description p {\r"+
        "    margin-bottom: 4px;\r"+
        "}\r"+
        ".description {\r"+
        "    display: block;\r"+
        "    position: relative;\r"+
        "    overflow: hidden;\r"+
        "}\r"+
        ".description p {\r"+
        "    margin-bottom: 8px;\r"+
        "}\r"+
        ".user-name {\r"+
        "    align-items: center;\r"+
        "    display: inline-flex;\r"+
        "    text-decoration: none !important;\r"+
        "}\r"+
        ".user-name:hover {\r"+
        "    text-decoration: underline !important;\r"+
        "}\r"+
        ".detail-line .user-name {\r"+
        "    font-weight: 700;\r"+
        "}\r"+
        ".user-management .user-info .user-name {\r"+
        "    color: #4288c9;\r"+
        "    font-weight: 600;\r"+
        "}\r"+
        ".npc-row-user .user-name {\r"+
        "    min-width: 0;\r"+
        "    max-width: 100%;\r"+
        "    font-size: 13px;\r"+
        "    display: flex;\r"+
        "    overflow: hidden;\r"+
        "}\r"+
        ".npc-row-user .user-name>* {\r"+
        "    flex-shrink: 0;\r"+
        "}\r"+
        ".npc-row-user .user-name>span:first-child {\r"+
        "    white-space: nowrap;\r"+
        "    text-overflow: ellipsis;\r"+
        "    flex-shrink: 1;\r"+
        "    min-width: 0;\r"+
        "    overflow: hidden;\r"+
        "}\r"+
        ".w_lv {\r"+
        "    vertical-align: middle;\r"+
        "    text-align: center;\r"+
        "    color: #fff;\r"+
        "    -webkit-user-select: none;\r"+
        "    -moz-user-select: none;\r"+
        "    user-select: none;\r"+
        "    background-image: url(https://wtr-lab.com/images/lvl.png);\r"+
        "    background-position: 0 0;\r"+
        "    background-repeat: no-repeat;\r"+
        "    background-size: 100%;\r"+
        "    width: 24px;\r"+
        "    min-width: 24px;\r"+
        "    height: 24px;\r"+
        "    font-weight: 700;\r"+
        "    display: inline-block;\r"+
        "    position: relative;\r"+
        "    overflow: hidden;\r"+
        "}\r"+
        ".icon {\r"+
        "    fill: currentColor;\r"+
        "    transform-origin: 50%;\r"+
        "    transform-box: fill-box;\r"+
        "    flex: none;\r"+
        "}\r"+
        ".npc-root {\r"+
        "    margin-top: 12px;\r"+
        "    margin-bottom: 4px;\r"+
        "}\r"+
        ".npc-header .npc-showmore-btn {\r"+
        "    color: #fd7e14;\r"+
        "    cursor: pointer;\r"+
        "    background: 0 0;\r"+
        "    border: 1px solid rgba(253, 126, 20, .3);\r"+
        "    border-radius: 100px;\r"+
        "    align-items: center;\r"+
        "    gap: 5px;\r"+
        "    padding: 2px 10px;\r"+
        "    font-size: 11px;\r"+
        "    font-weight: 600;\r"+
        "    transition: background .15s, border-color .15s;\r"+
        "    display: flex;\r"+
        "}\r"+
        ".npc-header .npc-showmore-btn:hover {\r"+
        "    background: rgba(253, 126, 20, .08);\r"+
        "    border-color: rgba(253, 126, 20, .5);\r"+
        "}\r"+
        ".npc-header .npc-showmore-btn .npc-showmore-count {\r"+
        "    background: rgba(253, 126, 20, .15);\r"+
        "    border-radius: 100px;\r"+
        "    padding: 0 5px;\r"+
        "    font-size: 10px;\r"+
        "}\r"+
        ".npc-rows {\r"+
        "    flex-direction: column;\r"+
        "    gap: 3px;\r"+
        "    display: flex;\r"+
        "}\r"+
        ".npc-row {\r"+
        "    border: 1px solid transparent;\r"+
        "    border-radius: 7px;\r"+
        "    align-items: center;\r"+
        "    gap: 8px;\r"+
        "    padding: 5px 8px;\r"+
        "    display: flex;\r"+
        "}\r"+
        ".npc-row.npc-gold {\r"+
        "    background: rgba(245, 158, 11, .08);\r"+
        "    border-color: rgba(245, 158, 11, .2);\r"+
        "}\r"+
        ".npc-row.npc-silver {\r"+
        "    background: rgba(148, 163, 184, .07);\r"+
        "    border-color: rgba(148, 163, 184, .18);\r"+
        "}\r"+
        ".npc-row.npc-bronze {\r"+
        "    background: rgba(205, 127, 50, .07);\r"+
        "    border-color: rgba(205, 127, 50, .18);\r"+
        "}\r"+
        ".npc-row:nth-child(2n) {\r"+
        "    background: rgba(0, 0, 0, .02);\r"+
        "}\r"+
        ".npc-row:hover {\r"+
        "    background: rgba(0, 0, 0, .07);\r"+
        "}\r"+
        ".npc-rank.npc-gold {\r"+
        "    color: #f59e0b;\r"+
        "}\r"+
        ".npc-rank.npc-silver {\r"+
        "    color: #94a3b8;\r"+
        "}\r"+
        ".npc-rank.npc-bronze {\r"+
        "    color: #cd7f32;\r"+
        "}\r"+
        ".npc-rank {\r"+
        "    text-align: center;\r"+
        "    color: #bbb;\r"+
        "    flex-shrink: 0;\r"+
        "    width: 18px;\r"+
        "    font-size: 11px;\r"+
        "    font-weight: 800;\r"+
        "}\r"+
        ".npc-row-user {\r"+
        "    flex: 1;\r"+
        "    min-width: 0;\r"+
        "}\r"+
        ".npc-row-user strong {\r"+
        "    font-size: 11px;\r"+
        "}\r"+
        ".npc-ticket-pill {\r"+
        "    flex-shrink: 0;\r"+
        "    align-items: center;\r"+
        "    gap: 3px;\r"+
        "    display: inline-flex;\r"+
        "}\r"+
        ".npc-ticket-pill .npc-icon {\r"+
        "    width: 18px;\r"+
        "    height: 18px;\r"+
        "}\r"+
        ".npc-ticket-pill .npc-amount {\r"+
        "    color: #c96a00;\r"+
        "    font-size: 12px;\r"+
        "    font-weight: 700;\r"+
        "}\r"+
        ".npc-footer-btn {\r"+
        "    color: #fd7e14;\r"+
        "    cursor: pointer;\r"+
        "    text-align: center;\r"+
        "    background: 0 0;\r"+
        "    border: none;\r"+
        "    border-top: 1px solid rgba(0, 0, 0, .06);\r"+
        "    width: 100%;\r"+
        "    margin-top: 4px;\r"+
        "    padding: 6px 0 2px;\r"+
        "    font-size: 11px;\r"+
        "    font-weight: 600;\r"+
        "    transition: opacity .15s;\r"+
        "    display: block;\r"+
        "}\r"+
        ".npc-footer-btn:hover {\r"+
        "    opacity: .75;\r"+
        "}\r"+
        ".text-gold {\r"+
        "    color: #ffc107;\r"+
        "}\r"+
        ".text-silver {\r"+
        "    color: silver;\r"+
        "}\r"+
        ".text-bronze {\r"+
        "    color: #cd7f32;\r"+
        "}\r"+
        ".text-platinum {\r"+
        "    color: #00b4d8;\r"+
        "}\r"+
        ".text-ruby {\r"+
        "    color: #dc143c;\r"+
        "}\r"+
        ".text-google {\r"+
        "    color: #1a73e8;\r"+
        "}\r"+
        ".text-ticket-gold {\r"+
        "    color: #d99c2b;\r"+
        "}\r"+
        ".rounded-lg {\r"+
        "    border-radius: .4rem;\r"+
        "}\r"+
        ".separator {\r"+
        "    display: flex;\r"+
        "    align-items: center;\r"+
        "    text-align: center;\r"+
        "    min-height: 17px;\r"+
        "    font-size: 13px;\r"+
        "    line-height: 20px;\r"+
        "}\r"+
        ".separator:after, .separator:before {\r"+
        "    content: \"\";\r"+
        "    flex: 1 1;\r"+
        "    border-bottom: 1.5px solid #21252940;\r"+
        "    margin: 0 4px;\r"+
        "}\r"+
        ".model {\r"+
        "    font-weight: bold;\r"+
        "}\r"+
        ".glossaryTerm {\r"+
        "    font-weight: bold;\r"+
        "    color: inherit;\r"+
        "}\r"+
        ".userTerm {\r"+
        "    font-weight: bold;\r"+
        "    color: #1976d2;\r"+
        "}\r"+
        ".patchTerm {\r"+
        "    font-weight: bold;\r"+
        "    color: #006c36;\r"+
        "}";
    }

    async getChapterUrls(dom) {
        let leaves = dom.baseURI.split("/");
        let novelIndex = leaves.indexOf("novel");
        let language = leaves[novelIndex - 1];
        let id = leaves[novelIndex + 1];
        let slug = leaves[leaves.length - 1].split("?")[0];
        this.slug = slug;
        let chapters = (await HttpClient.fetchJson("https://wtr-lab.com/api/chapters/" + id)).json;
        let serie_id = chapters.chapters[0].serie_id;

        try {
            let terms = (await HttpClient.fetchJson("https://wtr-lab.com/api/v2/user/config")).json;
            this.terms = terms?.config?.terms.filter(a => (a?.[4] == null) || (a?.[4] ?? []).includes(serie_id));

        } catch (error) {
            this.terms = [];
        }

        let formatTitle = t => t.replace(/^Chapter\s+(\d+)\s*:?\s+/, (_, n) => `Chapter ${n.padStart(4, "0")}: `);

        return chapters.chapters.map(a => ({
            sourceUrl: "https://wtr-lab.com/"+language+"/novel/"+id+"/"+slug+"/chapter-"+a.order, 
            title: (document.getElementById("removeChapterNumberCheckbox").checked)?formatTitle(a.title):a.order.toString().padStart(4, "0")+": "+formatTitle(a.title)
        }));
    }


    async loadEpubMetaInfo(dom) {
        // Reload the page using HttpClient
        let tocHtml = (await HttpClient.wrapFetch(dom.baseURI)).responseXML;

        // Parse JSON again from reloaded page
        let json = tocHtml.querySelector("script#__NEXT_DATA__")?.textContent;
        json = JSON.parse(json);
        console.log("[WtrlabParser] JSON: ", json);

        let serieData = json?.props.pageProps.serie?.serie_data;
        let genres = serieData?.genres || [];

        const genreMap = {
            1: "Action", 2: "Adult", 3: "Adventure", 4: "Comedy", 5: "Drama",
            6: "Ecchi", 7: "Erciyuan", 8: "Fan-Fiction", 9: "Fantasy", 10: "Game",
            11: "Gender-Bender", 12: "Harem", 13: "Historical", 14: "Horror", 15: "Josei",
            16: "Martial-Arts", 17: "Mature", 18: "Mecha", 19: "Military", 20: "Mystery",
            21: "Psychological", 22: "Romance", 23: "School-Life", 24: "Sci-Fi", 25: "Seinen",
            26: "Shoujo", 27: "Shoujo-Ai", 28: "Shounen", 29: "Shounen-Ai", 30: "Slice-Of-Life",
            31: "Smut", 32: "Sports", 33: "Supernatural", 34: "Tragedy", 35: "Urban-Life",
            36: "Wuxia", 37: "Xianxia", 38: "Xuanhuan", 39: "Yaoi", 40: "Yuri"
        };

        // Map IDs to objects containing id and title
        this.genre = genres
            .filter(id => genreMap[id])
            .map(id => ({
                id: id,
                title: genreMap[id]
            }));

        this.tags = json?.props.pageProps.tags;
        const decodedTitle = this.decodeTitle(serieData?.data?.title);
        this.title = decodedTitle;
        this.description = serieData?.data?.description;
        this.author = serieData?.author;

        // Use the series image if present and non-empty, otherwise a placeholder
        const image = serieData?.data?.image;
        this.img = (typeof image === "string" && image.trim() !== "")
            ? image
            : "https://wtr-lab.com/placeholder.png";

        // Find the raw whose id matches serieData.raw_id and use its slug as the source
        const raws = json?.props.pageProps.serie?.raws || [];
        const matchedRaw = raws.find(raw => raw.id === serieData?.raw_id);
        this.source = matchedRaw?.slug;

        this.chapters = serieData?.chapter_count;
        this.characters = serieData?.char_count;
        this.serieData = serieData;
        this.names = json?.props.pageProps.serie?.names || [];
        this.otherSeries = json?.props.pageProps.serie?.other_series || [];
        this.ranks = json?.props.pageProps.serie?.ranks || null;
        this.locale = json?.query?.locale ?? "en";
        this.champions = await this.fetchChampions(json?.query?.raw_id ?? serieData?.raw_id);
        return;
    }

    decodeTitle(title) {
        if (typeof title !== "string") return title;

        return title.replace(/%\{[^|]+\|([^}]+)\}/g, (match, base64) => {
            try {
                return decodeURIComponent(
                    Array.from(atob(base64))
                        .map(char => "%" + char.charCodeAt(0).toString(16).padStart(2, "0"))
                        .join("")
                );
            } catch (error) {
                console.warn("[WtrlabParser] Failed to decode title substitution:", base64, error);
                return match;
            }
        });
    }

    formatTitle(link) {
        let span = link.querySelector("span").textContent.trim();
        let num = link.querySelector("b").textContent.trim().replace("#", "");
        return num + ": " + span;
    }

    findContent(dom) {
        return Parser.findConstructedContent(dom);
    }

    extractTitleImpl() {
        return this.title;
    }

    extractAuthor() {
        return this.author;
    }

    findCoverImageUrl() {
        return this.img;
        // return util.getFirstImgSrc(dom, ".series-list");
    }

    extractSubject() {
        let tagsgenre = (this.genre || []).map(g => g.title);
        let tagstags = (this.tags || []).map(tag => tag.title);

        let tags = tagsgenre.concat(tagstags);
        return tags.join(", ");
    }

    extractDescription() {
        return this.description;
    }

    async fetchChampions(rawId) {
        if (rawId == null) {
            return [];
        }
        try {
            let json = (await HttpClient.fetchJson(`https://wtr-lab.com/api/v2/serie/${rawId}/champions`)).json;
            return Array.isArray(json?.champions) ? json.champions : [];
        } catch (error) {
            return [];
        }
    }

    getInformationEpubItemChildNodes() {
        if (!this.serieData) {
            return [];
        }
        // let base = "https://wtr-lab.com/" + (this.locale ?? "en");
        let base = "";
        this.iconCounter = 0;
        let html = "<div class=\"tab-panel\">";
        html += this.buildSummaryHtml();
        html += this.buildOtherNovelsHtml(base);
        html += "<div class=\"section-header\"><span class=\"section-title\">Details</span></div>";
        html += this.buildDetailsHtml(base);
        html += this.buildPatronsHtml(base);
        html += this.buildGenreAndTagsHtml();
        html += "</div>";
        let doc = util.sanitize(html);
        return [doc.body.firstElementChild];
    }

    //-------- helpers --------

    esc(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    decodeBase64Url(b64) {
        if (util.isNullOrEmpty(b64)) {
            return "";
        }
        try {
            let s = b64.replace(/-/g, "+").replace(/_/g, "/");
            while (s.length % 4 !== 0) {
                s += "=";
            }
            let bytes = Uint8Array.from(atob(s), c => c.charCodeAt(0));
            return new TextDecoder().decode(bytes);
        } catch (error) {
            return "";
        }
    }

    formatDate(value) {
        let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value ?? "");
        if (m === null) {
            return "";
        }
        return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).toLocaleDateString(
            "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
    }

    collectTitles() {
        let data = this.serieData?.data ?? {};
        let candidates = [
            data.title,
            this.decodeBase64Url(data.raw_title_b64),
            data.raw?.title
        ];
        for (let n of this.names) {
            candidates.push(n.title, this.decodeBase64Url(n.raw_title_b64), n.raw_title);
        }
        let titles = [];
        for (let t of candidates) {
            let trimmed = (t ?? "").trim();
            if (trimmed !== "" && !titles.includes(trimmed)) {
                titles.push(trimmed);
            }
        }
        return titles;
    }

    isUserPresent(user) {
        return (user != null) && !util.isNullOrEmpty(user.id);
    }

    userLinkHtml(user, base) {
        let name = util.isNullOrEmpty(user.username) ? "User-" + String(user.id).slice(0, 8) : user.username;
        let html = "<a class=\"user-name user-link\" href=\"" + base + "/profile/" + encodeURIComponent(user.id) + "\">";
        html += "<span>" + this.esc(name) + "</span>";
        let role = Number(user.role);
        if (Number.isInteger(role) && 2 <= role && role <= 5) {
            html += "<span title=\"Lv. " + role + "\" style=\"background-position:0 -" + (role * 24) + "px\" class=\"w_lv user-level\"></span>";
        }
        if (["silver", "gold", "platinum", "ruby"].includes(user.member)) {
            html += "<div class=\"user-badge-wrap\">" + this.iconHtml("patreon", user.member) + "</div>";
        }
        html += "</a>";
        return html;
    }

    //-------- sections --------

    buildSummaryHtml() {
        let description = (this.serieData?.data?.description ?? "").trim();
        let html = "<div class=\"section-header\"><span class=\"section-title\">Novel Summary</span></div>";
        html += "<div class=\"desc-wrap novel-summary\"><span class=\"description\">";
        for (let p of description.split(/\n/).filter(s => s.trim() !== "")) {
            html += "<p>" + this.esc(p.trim()) + "</p>";
        }
        html += "</span></div>";
        return html;
    }

    buildOtherNovelsHtml(base) {
        if (this.otherSeries.length === 0) {
            return "";
        }
        let html = "<div class=\"author-novels\">";
        html += "<div class=\"section-header\"><span class=\"section-title\">Author's Other Novels</span></div>";
        html += "<ul class=\"rounded-lg related-list\">";
        this.otherSeries.forEach((s, i) => {
            let title = s.data?.title ?? "";
            let href = base + "/novel/" + encodeURIComponent(s.raw_id) + "/" + encodeURIComponent(s.slug);
            html += "<li class=\"related-item\">";
            html += "<a class=\"related-link\" title=\"" + this.esc(title) + "\" href=\"" + href + "\">";
            html += "<span class=\"related-rank\">" + (i + 1) + "</span><span>" + this.esc(title) + "</span></a></li>";
        });
        html += "</ul></div>";
        return html;
    }

    buildDetailsHtml(base) {
        let s = this.serieData;
        let row = (label, valueHtml, valueClass = "info-value") =>
            "<div class=\"info-row\"><span class=\"info-label\">" + label + "</span><div class=\"" + valueClass + "\">" + valueHtml + "</div></div>";
        let html = "<div class=\"rounded-lg info-card\">";

        let titles = this.collectTitles();
        if (0 < titles.length) {
            html += row("Titles", "<ul class=\"title-list\">" +
                titles.map(t => "<li><span>" + this.esc(t) + "</span></li>").join("") + "</ul>");
        }

        let status = ["Ongoing", "Completed", "Hiatus", "Dropped"][s.status];
        if (status !== undefined) {
            html += row("Status", "<span>" + status + "</span>");
        }

        let added = this.formatDate(s.created_at);
        if (added !== "") {
            html += row("Date Added", "<span>" + added + "</span>");
        }

        let rawAuthor = s.data?.raw?.author || s.author || "";
        let altAuthor = s.data?.author ?? "";
        if (rawAuthor !== "") {
            let authorHref = base + "/author/" + encodeURIComponent(rawAuthor);
            let authorHtml = "<a href=\"" + authorHref + "\">" + this.esc(rawAuthor) + "</a>";
            if (altAuthor !== "" && altAuthor !== rawAuthor) {
                authorHtml += "<a class=\"author-alt\" href=\"" + authorHref + "\">" + this.esc(altAuthor) + "</a>";
            }
            html += row("Author", authorHtml, "info-value-stack");
        }

        html += row("Chapters", "<span>" + this.formatNumber(s.chapter_count) + "</span>");
        html += row("Characters", "<span>" + this.formatNumber(s.char_count) + "</span>");
        html += row("Source", "<span>" + this.esc(this.source) + "</span>");

        if (this.isUserPresent(s.requested_by_user)) {
            html += row("Requested", this.userLinkHtml(s.requested_by_user, base));
        }
        if (this.isUserPresent(s.released_by_user)) {
            html += "<div class=\"info-row\" translate=\"no\"><span class=\"info-label-icon\">";
            html += this.iconHtml("ticket", "gold");
            html += "<span>Released</span></span><div class=\"info-value\">" + this.userLinkHtml(s.released_by_user, base) + "</div></div>";
        }

        let chips = "";
        for (let [key, label, path] of [["week", "Weekly", "weekly"], ["month", "Monthly", "monthly"], ["all", "All Time", "all_time"]]) {
            if (this.ranks?.[key] != null) {
                chips += "<a class=\"rank-chip\" href=\"" + base + "/ranking/" + path + "\">";
                chips += "<span class=\"rank-chip-label\">" + label + "</span>";
                chips += "<span class=\"rank-chip-value\">#" + this.esc(this.ranks[key]) + "</span></a>";
            }
        }
        if (chips !== "") {
            html += row("Rankings", chips, "info-value-wrap");
        }

        html += "</div>";
        return html;
    }

    buildPatronsHtml(base) {
        if (this.champions.length === 0) {
            return "";
        }
        let html = "<div class=\"npc-root\">";
        html += "<div class=\"npc-header patrons-header\">";
        html += this.iconHtml("crown");
        html += "<span class=\"patrons-title\">Novel Patrons</span></div><div class=\"npc-rows\">";
        let rankClasses = ["npc-gold", "npc-silver", "npc-bronze"];
        this.champions.forEach((c, i) => {
            let rankClass = rankClasses[i] ?? "";
            let gold = 0 < (c.gold_spent ?? 0);
            let silver = 0 < (c.silver_spent ?? 0);
            let ticketVariant = (gold && silver) ? "mixed" : (gold ? "gold" : "silver");
            let amount = ((c.total_tickets ?? 0) / 100).toLocaleString("en-US", { maximumFractionDigits: 2 });
            html += "<div class=\"" + ("npc-row " + rankClass).trim() + "\">";
            html += "<span class=\"" + ("npc-rank " + rankClass).trim() + "\">" + (i + 1) + "</span>";
            html += "<div class=\"npc-row-user\">" + this.userLinkHtml({ ...c.user, id: c.user?.id ?? c.user_id }, base) + "</div>";
            html += "<span class=\"npc-ticket-pill\" translate=\"no\">";
            html += this.iconHtml("ticket", ticketVariant);
            html += "<span class=\"npc-amount\">" + amount + "</span></span></div>";
        });
        html += "</div></div>";
        return html;
    }

    buildGenreAndTagsHtml() {
        let groups = [];

        let genres = this.genre || [];
        if (0 < genres.length) {
            // let chips = genres.map(g => "<a href=\"https://wtr-lab.com/" + this.locale + "/novel-list?genre=" + g.id +
            let chips = genres.map(g => "<a href=\"/novel-list?genre=" + g.id +
                "\"><span class=\"tag-chip\">" + this.esc(g.title.toLowerCase()) + "</span></a>").join("");
            groups.push(this.tagGroupHtml("Genre", genres.length, chips));
        }

        let byCategory = new Map();
        for (let tag of (this.tags || [])) {
            if (!byCategory.has(tag.category_id)) {
                byCategory.set(tag.category_id, { name: tag.category_name, tags: [] });
            }
            byCategory.get(tag.category_id).tags.push(tag);
        }
        for (let id of [...byCategory.keys()].sort((a, b) => a - b)) {
            let category = byCategory.get(id);
            let isProtagonist = category.name === "Protagonist Archetypes";
            let items = category.tags.map(tag => {
                let label = tag.title;
                if (isProtagonist) {
                    let stripped = label.replace(/\s+Protagonist$/, "");
                    label = (stripped !== "") ? stripped : label;
                }
                let featured = { "Male Protagonist": "male-pro", "Female Protagonist": "female-pro" }[tag.title];
                let featuredRank = { "male-pro": 0, "female-pro": 1 }[featured] ?? 2;
                return { id: tag.id, label: label, featured: featured, featuredRank: featuredRank };
            });
            items.sort((a, b) => (a.featuredRank - b.featuredRank) || a.label.localeCompare(b.label)); 
            let chips = items.map(t => {
                let cls = t.featured ? "tag-chip-featured " + t.featured : "tag-chip";
                // return "<a href=\"https://wtr-lab.com/" + this.locale + "/novel-finder?ti=" + t.id +
                return "<a href=\"/novel-finder?ti=" + t.id +
                    "\"><span class=\"" + cls + "\">" + this.esc(t.label) + "</span></a>";
            }).join("");
            groups.push(this.tagGroupHtml(category.name, items.length, chips));
        }

        if (groups.length === 0) {
            return "";
        }
        let html = "<div class=\"section-header\"><span class=\"section-title\">Genre &amp; Tags</span></div>";
        html += "<div class=\"rounded-lg info-card\">" + groups.join("") + "</div>";
        return html;
    }

    tagGroupHtml(name, count, chipsHtml) {
        let html = "<div class=\"tag-group\"><div class=\"tag-group-title\"><span>" + this.esc(name) + "</span>";
        html += "<span class=\"tag-group-count\">" + count + "</span></div>" + chipsHtml + "</div>";
        return html;
    }

    // inline SVG icons, ticket gradients are defined inside each icon with unique ids
    iconHtml(type, variant) {
        if (type === "patreon") {
            return "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" class=\"icon user-badge-icon text-" + variant + "\">" +
                "<path d=\"M22.957 7.21c-.004-3.064-2.391-5.576-5.191-6.482-3.478-1.125-8.064-.962-11.384.604C2.357 3.231 1.093 7.391 1.046 11.54c-.039 3.411.302 12.396 5.369 12.46 3.765.047 4.326-4.804 6.068-7.141 1.24-1.662 2.836-2.132 4.801-2.618 3.376-.836 5.678-3.501 5.673-7.031\"></path></svg>";
        }
        if (type === "crown") {
            return "<svg viewBox=\"0 -960 960 960\" width=\"18\" height=\"18\" class=\"icon patrons-crown text-ticket-gold\">" +
                "<path d=\"M200-160v-80h560v80zm0-140-51-321q-2 0-4.5.5t-4.5.5q-25 0-42.5-17.5T80-680t17.5-42.5T140-740t42.5 17.5T200-680q0 7-1.5 13t-3.5 11l125 56 125-171q-11-8-18-21t-7-28q0-25 17.5-42.5T480-880t42.5 17.5T540-820q0 15-7 28t-18 21l125 171 125-56q-2-5-3.5-11t-1.5-13q0-25 17.5-42.5T820-740t42.5 17.5T880-680t-17.5 42.5T820-620q-2 0-4.5-.5t-4.5-.5l-51 321zm68-80h424l26-167-105 46-133-183-133 183-105-46zm212 0\"></path></svg>";
        }
        // ticket: gold = color-2, silver = color-3, mixed = color-4
        let stops = {
            gold: [2, [["0", "#f12711"], ["1", "#f5af19"]]],
            silver: [3, [["0", "#7f8c8d"], ["1", "#bdc3c7"]]],
            mixed: [4, [["0", "#f12711"], ["0.5", "#f5af19"], ["0.5", "#7f8c8d"], ["1", "#bdc3c7"]]]
        }[variant] ?? [3, [["0", "#7f8c8d"], ["1", "#bdc3c7"]]];
        let gradientId = "color-" + stops[0] + "-" + (this.iconCounter++);
        let html = "<svg viewBox=\"0 -960 960 960\" width=\"24\" height=\"24\" class=\"icon label-ticket-icon npc-icon\">";
        html += "<defs><linearGradient id=\"" + gradientId + "\">";
        for (let [offset, color] of stops[1]) {
            html += "<stop offset=\"" + offset + "\" stop-color=\"" + color + "\"></stop>";
        }
        html += "</linearGradient></defs>";
        html += "<path fill=\"url(#" + gradientId + ")\" d=\"M160-160q-33 0-56.5-23.5T80-240v-135q0-11 7-19t18-10q24-8 39.5-29t15.5-47-15.5-47-39.5-29q-11-2-18-10t-7-19v-135q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v135q0 11-7 19t-18 10q-24 8-39.5 29T800-480t15.5 47 39.5 29q11 2 18 10t7 19v135q0 33-23.5 56.5T800-160z\"></path>";
        html += "<path fill=\"#ffffff\" d=\"M332.472-290.32c-17.915 0-30.648-7.98-38.199-23.97-7.553-15.99-5.708-30.82 5.532-44.53l116.97-142.25v-126.46H395.7q-8.958 0-15.017-6.06c-4.04-4.04-6.06-9.05-6.06-15.02 0-5.98 2.02-10.96 6.06-15.02 4.04-4.02 9.044-6.05 15.017-6.05h168.605c5.97 0 10.975 2.03 15.014 6.05 4.04 4.06 6.061 9.04 6.061 15.02 0 5.97-2.021 10.98-6.061 15.02q-6.059 6.06-15.014 6.06h-21.076v126.46l116.968 142.25c11.238 13.71 13.084 28.54 5.532 44.53-7.549 15.99-20.284 23.97-38.198 23.97zm42.151-63.23H585.38l-71.658-84.31h-67.441z\"></path></svg>";
        return html;
    }

    formatNumber(value) {
        // 1369 -> "1,369", 3196014 -> "3,196,014" (non-numeric values are left as they are)
        const n = Number(String(value ?? "").replace(/,/g, ""));
        return value === "" || value == null || Number.isNaN(n)
            ? String(value ?? "")
            : n.toLocaleString("en-US");
    }

    async fetchChapter(url) {
        // Per-request throttle: 1000–1999 ms
        const delay = 1000 + Math.floor(Math.random() * 1000);
        console.log(`[WtrlabParser] Delaying ${delay} ms before fetching: ${url}`);
        await util.sleep(delay);
        
        let leaves = url.split("/");
        let novelIndex = leaves.indexOf("novel");
        let language = leaves[novelIndex - 1];
        let id = leaves[novelIndex + 1];
        let chapterPart = leaves[leaves.length - 1];
        let chapter = chapterPart.startsWith("chapter-")
            ? chapterPart.slice(8)
            : chapterPart;
            
        let fetchUrl = "https://wtr-lab.com/api/reader/get";
        let formData = 
            {
                "translate": "ai",
                "language": language,
                "raw_id": id,
                "chapter_no": chapter,
                "retry": false,
                "force_retry": false
            };
        let header = {"Content-Type": "application/json;charset=UTF-8"};
        let options = {
            method: "POST",
            body: JSON.stringify(formData),
            headers: header,
            parser: this
        };

        // 1. Fetch the initial JSON
        let json = (await HttpClient.fetchJson(fetchUrl, options)).json;

        // 2. Fetch content from content_url if it exists
        if (json && json.content_url) {
            let contentFetchUrl = "https://wtr-lab.com" + json.content_url;
            let contentJson = (await HttpClient.fetchJson(contentFetchUrl)).json;

            // 3. Inject the "data" object right after "chapter" to match your desired schema structure
            let combinedJson = {};
            for (let key in json) {
                combinedJson[key] = json[key];
                if (key === "chapter") {
                    combinedJson.data = contentJson.data; // Extracts the inner data block
                }
            }
            json = combinedJson;
            console.log(`[${new Date().toLocaleString()}] [WtrlabParser] JSON:`, json);
        }

        return this.buildChapter(json, url);
    }
    
    isCustom200Error(response) {
        if (response.json?.code == "CHAPTER_LOCKED") {
            return true;
        }
        if (response.json.content_url?false:true) {
            return true;
        }
        if (response.json.requireTurnstile) {
            return true;
        }
        return false;
    }

    setCustom200ErrorResponse(url, wrapOptions, checkedresponse) {
        if (checkedresponse.json?.code == "CHAPTER_LOCKED") {
            let newresp = {};
            newresp.wrapOptions = wrapOptions;
            newresp.response = {};
            newresp.response.url = this.PostToUrl(checkedresponse.response.url, JSON.parse(wrapOptions.fetchOptions.body));
            newresp.response.status = 999;
            newresp.response.retryDelay = [];
            newresp.errorMessage = "Fetch of URL '"+newresp.response.url+"' failed.\nThe Chapter isn't Ai translated.";
            return newresp;
        }
        if (checkedresponse.json.requireTurnstile || checkedresponse.json.code == 1401) {
            let newresp = {};
            newresp.url = url;
            newresp.wrapOptions = wrapOptions;
            newresp.response = {};
            newresp.response.url = this.PostToUrl(checkedresponse.response.url, JSON.parse(wrapOptions.fetchOptions.body));
            newresp.response.status = 403;
            return newresp;
        } else {
            let newresp = {};
            newresp.url = url;
            newresp.wrapOptions = wrapOptions;
            newresp.response = {};
            newresp.response.url = this.PostToUrl(checkedresponse.response.url, JSON.parse(wrapOptions.fetchOptions.body));
            newresp.response.status = 999;
            if (document.getElementById("selectRetryLongerCheckbox").checked) {
                newresp.response.retryDelay = [25,25,25,25,25,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120,120];
            } else {
                newresp.response.retryDelay = [25,25,25,25,25];
            }
            newresp.errorMessage = "Fetch of URL '"+newresp.response.url+"' failed.\nThe server sends an empty Chapter try to open the URL and try again if you can see the Chapter on the normal website.\nIt could also be that you try to get an Ai translated novel that isn't Ai tranlated.";
            return newresp;
        }
    }

    PostToUrl(url, body) {
        let hostname = new URL(url).hostname;
        let translate = body.translate;
        let language = body.language;
        let raw_id = body.raw_id;
        let chapter_no = body.chapter_no;
        return "https://"+hostname+"/"+language+"/novel/"+raw_id+"/"+this.slug+"/chapter-"+chapter_no+"?service="+translate;
    }

    createModelSeparator(dom, modelName, aiId = null) {
        let separator = dom.createElement("div");
        separator.className = "separator";
        let modelSpan = dom.createElement("span");
        modelSpan.className = "model";
        if (aiId !== null && aiId !== undefined) {
            modelSpan.dataset.ai_id = aiId;
        }
        modelSpan.textContent = modelName;
        separator.appendChild(modelSpan);
        return separator;
    }

    buildChapter(json, url) {
        let newDoc = Parser.makeEmptyDocForContent(url);

        // Collect and merge all terms
        const mergedTerms = this.mergeAllTerms(json);

        // Create and append title with term replacements
        let title = newDoc.dom.createElement("h1");
        let titleText = json?.data?.data?.title ?? "";
        this.applyTermsToElement(title, titleText, mergedTerms, newDoc.dom);
        newDoc.content.appendChild(title);

        // Create content div
        let contentDiv = newDoc.dom.createElement("div");
        contentDiv.className = "content";
        contentDiv.dataset.chapterId = json.data.chapter_id;
        contentDiv.dataset.createdAt = json.data.created_at;
        if (json?.tasks[0]?.created_at) {
            contentDiv.dataset.reTranslatedAt = json.tasks[0].created_at;
        }
        contentDiv.dataset.fetchedAt = new Date().toISOString();

        // Add model separator if model exists
        if (json?.data?.data?.model) {
            let aiId = json?.data?.ai_id ?? "Unknown";
            let separator = this.createModelSeparator(newDoc.dom, json.data.data.model, aiId);
            contentDiv.appendChild(separator);
        } else if (json?.data?.ai_id) {
            let aiId = json.data.ai_id;
            let modelName = AI_ID_MAP[aiId] ?? "Unknown";
            let separator = this.createModelSeparator(newDoc.dom, modelName, aiId);
            contentDiv.appendChild(separator);
        }

        let imagecounter = 0;
        for (let element of json.data.data.body) {
            if (element === "[image]") {
                let imgnode = newDoc.dom.createElement("img");
                let imghref = json.data.data?.images?.[imagecounter++] ?? "";
                if (imghref === "") {
                    continue;
                }
                imgnode.src = imghref;
                contentDiv.appendChild(imgnode);
            } else if (typeof element === "string" && element.startsWith("[part:") && element.endsWith("]")) {
                let val = element.slice(6, -1);

                if (Object.values(AI_ID_MAP).includes(val)) {
                    let aiId = Object.keys(AI_ID_MAP).find(key => AI_ID_MAP[key] === val);
                    let separator = this.createModelSeparator(newDoc.dom, val, aiId);
                    contentDiv.appendChild(separator);
                } else {
                    let pnode = newDoc.dom.createElement("p");
                    this.applyTermsToElement(pnode, element, mergedTerms, newDoc.dom);
                    contentDiv.appendChild(pnode);
                }
            } else {
                let pnode = newDoc.dom.createElement("p");
                this.applyTermsToElement(pnode, element, mergedTerms, newDoc.dom);
                contentDiv.appendChild(pnode);
            }
        }

        newDoc.content.appendChild(contentDiv);
        return newDoc.dom;
    }

    collectUserTerms() {
        const userTerms = [];

        for (let configTerm of this.terms) {
            const pattern = configTerm[2];
            const replacement = configTerm[1];
            const caseSensitive = configTerm[3];
            const replaceGlossary = configTerm[6] ? true : false;

            if (!pattern) continue;

            // Skip patterns with leading/trailing underscores
            if (pattern.startsWith("_") || pattern.endsWith("_")) continue;

            // Handle pipe separator
            const patterns = pattern.split("|");

            for (let pat of patterns) {
                userTerms.push({
                    pattern: pat,
                    to: replacement,
                    className: "userTerm",
                    case: caseSensitive,
                    original: pat,
                    replaceGlossary: replaceGlossary,
                    hasWildcard: pat.includes("_")
                });
            }
        }

        return userTerms;
    }

    collectGlossaryTerms(json) {
        const glossaryTerms = [];
        const terms = json?.data?.data?.glossary_data?.terms ?? [];

        for (let i = 0; i < terms.length; i++) {
            const fallback = `※${i}〓`; 
            const english = terms[i][0] ?? fallback;
            const chinese = terms[i][1];
            const patterns = [`※${i}〓`, `※${i}⛬`];
            patterns.forEach(pattern => {
                glossaryTerms.push({
                    from: pattern,
                    to: english,
                    className: "glossaryTerm",
                    original: chinese
                });
            });
        }

        return glossaryTerms;
    }

    collectPatchTerms(json) {
        const patchTerms = [];
        const patches = json?.data?.data?.patch ?? [];

        for (let patch of patches) {
            const zh = patch.zh;
            const en = patch.en;

            if (!zh || !en) continue;

            patchTerms.push({
                from: zh,
                to: en,
                className: "patchTerm",
                original: zh
            });
        }

        return patchTerms;
    }

    mergeAllTerms(json) {
        const glossaryTerms = this.collectGlossaryTerms(json);
        const userTerms = this.collectUserTerms();
        const patchTerms = this.collectPatchTerms(json);

        // Handle replaceGlossary logic
        const processedUserTerms = [];
        const usedGlossaryIndices = new Set();

        for (let userTerm of userTerms) {
            if (userTerm.replaceGlossary) {
                // Find matching glossary term using pattern field
                let foundIndex = -1;
                for (let i = 0; i < glossaryTerms.length; i++) {
                    if (glossaryTerms[i].original === userTerm.pattern) {
                        foundIndex = i;
                        break;
                    }
                }

                if (foundIndex !== -1) {
                    // Replace pattern with glossary placeholder
                    processedUserTerms.push({
                        pattern: glossaryTerms[foundIndex].from,
                        to: userTerm.to,
                        className: "userTerm",
                        case: userTerm.case,
                        original: userTerm.original,
                        replaceGlossary: true,
                        hasWildcard: false
                    });
                    usedGlossaryIndices.add(foundIndex);
                } else {
                    processedUserTerms.push(userTerm);
                }
            } else {
                processedUserTerms.push(userTerm);
            }
        }

        // Filter out used glossary terms
        const remainingGlossaryTerms = glossaryTerms.filter((_, index) => !usedGlossaryIndices.has(index));

        // Merge all terms: glossary, user, patch
        return [...remainingGlossaryTerms, ...processedUserTerms, ...patchTerms];
    }

    applyTermsToElement(element, text, terms, dom) {
        // First expand user term patterns into actual matches for this specific text
        const expandedTerms = [];

        for (let term of terms) {
            if (term.className === "userTerm" && term.pattern) {
                // Expand wildcard or non-wildcard patterns
                if (term.replaceGlossary) {
                    // Treat as exact placeholder match (like glossary terms)
                    expandedTerms.push({
                        from: term.pattern,
                        to: term.to,
                        className: "userTerm",
                        case: false,
                        original: term.original
                    });
                } else if (term.hasWildcard) {
                    const regexPattern = term.pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".");
                    const flags = term.case ? "g" : "gi";
                    const regex = new RegExp(`\\b${regexPattern}\\b`, flags);

                    let match;
                    while ((match = regex.exec(text)) !== null) {
                        expandedTerms.push({
                            from: match[0],
                            to: term.to,
                            className: "userTerm",
                            case: term.case,
                            original: match[0]
                        });
                    }
                } else {
                    // Non-wildcard complete word matching
                    const flags = term.case ? "g" : "gi";
                    const regex = new RegExp(`\\b${term.pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, flags);

                    if (regex.test(text)) {
                        expandedTerms.push({
                            from: term.pattern,
                            to: term.to,
                            className: "userTerm",
                            case: term.case,
                            original: term.pattern
                        });
                    }
                }
            } else if (term.className === "glossaryTerm") {
                // Glossary terms use 'from' field directly
                expandedTerms.push({
                    from: term.from,
                    to: term.to,
                    className: "glossaryTerm",
                    case: false,
                    original: term.original
                });
            } else if (term.className === "patchTerm") {
                // Patch terms use 'from' field directly
                expandedTerms.push({
                    from: term.from,
                    to: term.to,
                    className: "patchTerm",
                    case: false,
                    original: term.original
                });
            }
        }

        let workingText = text;
        const replacements = [];

        // Collect all replacements with their positions
        for (let term of expandedTerms) {
            const searchText = term.from;
            const searchFlags = term.case ? "g" : "gi";

            const escapedSearch = searchText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const regex = new RegExp(escapedSearch, searchFlags);

            let match;
            while ((match = regex.exec(workingText)) !== null) {
                replacements.push({
                    start: match.index,
                    end: match.index + match[0].length,
                    matchedText: match[0],
                    term: term
                });
            }
        }

        // Sort replacements by start position
        replacements.sort((a, b) => a.start - b.start);

        // Remove overlapping replacements (keep first occurrence)
        const nonOverlapping = [];
        let lastEnd = -1;
        for (let replacement of replacements) {
            if (replacement.start >= lastEnd) {
                nonOverlapping.push(replacement);
                lastEnd = replacement.end;
            }
        }

        // Build DOM elements
        let lastIndex = 0;
        for (let replacement of nonOverlapping) {
            // Add text before replacement
            if (replacement.start > lastIndex) {
                const textNode = dom.createTextNode(workingText.substring(lastIndex, replacement.start));
                element.appendChild(textNode);
            }

            // Handle patch terms with spacing outside of span
            if (replacement.term.className === "patchTerm") {
                const hasSpaceBefore = replacement.start > 0 && workingText[replacement.start - 1] === " ";
                const hasSpaceAfter = replacement.end < workingText.length && workingText[replacement.end] === " ";

                // Add space before if needed
                if (!hasSpaceBefore && replacement.start > 0 && /\S/.test(workingText[replacement.start - 1])) {
                    const spaceNode = dom.createTextNode(" ");
                    element.appendChild(spaceNode);
                }

                // Create span for replacement
                const span = dom.createElement("span");
                span.className = replacement.term.className;
                span.setAttribute("data-original", replacement.term.original);
                span.textContent = replacement.term.to;
                element.appendChild(span);

                // Add space after if needed
                if (!hasSpaceAfter && replacement.end < workingText.length && /\S/.test(workingText[replacement.end])) {
                    const spaceNode = dom.createTextNode(" ");
                    element.appendChild(spaceNode);
                }
            } else {
                // Create span for non-patch terms
                const span = dom.createElement("span");
                span.className = replacement.term.className;
                span.setAttribute("data-original", replacement.term.original);
                span.textContent = replacement.term.to;
                element.appendChild(span);
            }

            lastIndex = replacement.end;
        }

        // Add remaining text
        if (lastIndex < workingText.length) {
            const textNode = dom.createTextNode(workingText.substring(lastIndex));
            element.appendChild(textNode);
        }
    }
}

const AI_ID_MAP = {
    101: "gemini-3.0-flash",
    102: "gemini-2.5-flash",
    103: "gemini-2.0-flash",
    104: "gemini-2.5-flash-lite",
    105: "gemini-3.1-flash-lite",
    106: "gemini-3.5-flash",
    107: "gemini-3.6-flash",
    108: "gemini-3.5-flash-lite",
    109: "gemini-3.7-flash",
    110: "gemini-3.8-flash",
    111: "gemini-4-hydrogen",
    201: "deepseek-chat",
    202: "deepseek-v4-flash",
    301: "kimi-k2-instruct-0905",
    302: "gpt-oss-120b",
    501: "mistral-large"
};

import miniWebsiteHtml from './mini-website.html?raw';

const template = document.createElement('template');
template.innerHTML = miniWebsiteHtml;

class MiniWebsite extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).append(template.content.cloneNode(true));
    }
}

customElements.define('mini-website', MiniWebsite);

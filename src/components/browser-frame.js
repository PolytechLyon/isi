import browserFrameHtml from './browser-frame.html?raw';

const template = document.createElement('template');
template.innerHTML = browserFrameHtml;

/**
 * BrowserFrame web component with one attribute and two slots.
 *
 * The `url` attribute provides the URL in the browser's address bar.
 * The `content` slot provides the browser's content.
 * The `network` slot provides the content of the network part.
 */
class BrowserFrame extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).append(template.content.cloneNode(true));
    }

    connectedCallback() {
        this.shadowRoot.querySelector('span.url').textContent = this.getAttribute('url') ?? '';
    }
}

customElements.define('browser-frame', BrowserFrame);

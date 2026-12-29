class CommonFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <footer>
            <div class="container footer-grid">
            <div>
                <strong style="color:var(--parchment);">Kirin Xiangqi · 麒麟象棋队</strong><br>
                <span>[Singapore] · [Contact / Rules Link]</span>
            </div>
            <div>
                <a href="https://xiangqi.xyz/board.html">Online Board · 在线棋盘</a> ·
                <a href="#events">Events · 赛事</a> ·
                <a href="#ladder">麒麟榜</a>
            </div>
            </div>
        </footer>
    `
  }
}

customElements.define('common-footer', CommonFooter)

class CommonHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <nav class="subnav" aria-label="Page sections">
        <div class="container subnav-inner">
          <a class="brand-mini" href="#top">
            <img src="assets/img/logo.jpeg" alt="Kirin Xiangqi emblem">
            <span>Kirin Xiangqi · 麒麟象棋队 · T25SS0047J</span>
          </a>
          <div class="nav-links">
            <a href="#about">关于 · About</a>
            <div class="dropdown">
              <button class="dropbtn" type="button" onclick="myFunction()">赛事报道
                <i class="fa fa-caret-down"></i>
              </button>
              <div class="dropdown-content" id="myDropdown">
                <a href="https://xiangqi.xyz/tournament/2025/qiyoubei2025.html">棋友杯2025</a>
                <a href="https://xiangqi.xyz/tournament/2025/qilinbang2025.html">麒麟榜2025</a>
                <a href="https://xiangqi.xyz/tournament/2026/qilinbang2026.html">麒麟榜2026</a>
              </div>
            </div>
            <a href="#ladder">麒麟榜 · Ladder</a>
            <a href="#gallery">剪影 · Gallery</a>
            <a href="board.html"><strong>在线棋盘 · Online Board</strong></a>
            <a href="#join">加入 · Join</a>
          </div>
        </div>
      </nav>
    `;
    setActivePage(this);
  }
}

class CommonFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer>
        <div class="container footer-grid">
          <div>
            <strong style="color:var(--parchment, var(--ui-text));">Kirin Xiangqi · 麒麟象棋队 · T25SS0047J</strong><br>
            <span>[Singapore] · [Contact / Rules Link]</span>
          </div>
          <div>
            <a href="https://xiangqi.xyz/board.html">Online Board · 在线棋盘</a> ·
            <a href="#events">Events · 赛事</a> ·
            <a href="#ladder">麒麟榜</a>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('common-header', CommonHeader);
customElements.define('common-footer', CommonFooter);

function setActivePage(root = document) {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/index.html';
  const navLinks = root.querySelectorAll('.subnav .nav-links a, .topnav a');

  navLinks.forEach(link => {
    const linkUrl = new URL(link.href, window.location.origin);
    const linkPath = linkUrl.pathname.replace(/\/+$/, '') || '/index.html';
    link.classList.toggle('active', linkPath === currentPath);
  });
}


    // this.innerHTML = `
    //   <div class="topnav">
    //     <a href="https://xiangqi.xyz/index.html">首页</a>
    //     <div class="dropdown">
    //       <button class="dropbtn" type="button" onclick="myFunction()">赛事报道
    //         <i class="fa fa-caret-down"></i>
    //       </button>
    //       <div class="dropdown-content" id="myDropdown">
    //         <a href="https://xiangqi.xyz/tournament/2025/qiyoubei2025.html">棋友杯2025</a>
    //         <a href="https://xiangqi.xyz/tournament/2025/qilinbang2025.html">麒麟榜2025</a>
    //         <a href="https://xiangqi.xyz/tournament/2026/qilinbang2026.html">麒麟榜2026</a>
    //       </div>
    //     </div>
    //     <a href="https://xiangqi.xyz/tournament.html">近期赛事</a>
    //     <a href="https://xiangqi.xyz/ranking.html">麒麟榜</a>
    //     <a href="https://xiangqi.xyz/livestream.html">直播室</a>
    //     <a href="https://xiangqi.xyz/merchant.html">商品</a>
    //     <a href="https://xiangqi.xyz/tournament_manager.html">编排比赛</a>
    //     <a href="https://xiangqi.xyz/classroom/index.html">在线课堂</a>
    //     <a href="https://xiangqi.xyz/contact.html">联络我们</a>
    //     <a href="https://xiangqi.xyz/about.html">关于我们</a>
    //   </div>
    // `;

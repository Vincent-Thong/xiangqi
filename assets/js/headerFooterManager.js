class CommonHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="topnav">
        <a href="https://xiangqi.xyz/index.html">首页</a>
        <div class="dropdown">
          <button class="dropbtn" onclick="myFunction()">赛事报道
            <i class="fa fa-caret-down"></i>
          </button>
          <div class="dropdown-content" id="myDropdown">
            <a href="https://xiangqi.xyz/tournament/2025/qiyoubei2025.html">棋友杯2025</a>
            <a href="https://xiangqi.xyz/tournament/2025/qilinbang2025.html">麒麟榜2025</a>
            <a href="https://xiangqi.xyz/tournament/2026/qilinbang2026.html">麒麟榜2026</a>
          </div>
        </div>
        <a href="https://xiangqi.xyz/tournament.html">近期赛事</a>
        <a href="https://xiangqi.xyz/ranking.html">麒麟榜</a>
        <a href="https://xiangqi.xyz/livestream.html">直播室</a>
        <a href="https://xiangqi.xyz/merchant.html">商品</a>
        <a href="https://xiangqi.xyz/tournament_manager.html">编排比赛</a>
        <a href="https://xiangqi.xyz/classroom/index.html">在线课堂</a>
        <a href="https://xiangqi.xyz/contact.html">联络我们</a>
        <!--
        <div class="dropdown">
          <button class="dropbtn" onclick="myInvestmentFunction()">投资理财
            <i class="fa fa-caret-down"></i>
          </button>
          <div class="dropdown-content" id="myInvestmentDropdown">
            <a href="https://xiangqi.xyz/investment/investments.html?ticker=9988">阿里巴巴 (9988.HK)</a>
            <a href="https://xiangqi.xyz/investment/investments.html?ticker=hst-si">恒生科技 ETF (HST.SI)</a>
          </div>
        </div>
        -->
        <a href="https://xiangqi.xyz/about.html">关于我们</a>
      </div>
    `
  }
}

customElements.define('common-header', CommonHeader)

// dynamically highlight the active page (change the style of the nav link for the current page)
function setActivePage() {
  const currentPage = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('common-header div a');
  console.log(currentPage)  // for debugging purpose

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    _linkPage = linkPage.split('/').pop()
    console.log(_linkPage + " compared with " + currentPage)  // for debugging purpose
    if (_linkPage === currentPage) {
      link.classList.add('active');
      console.log(_linkPage + " matches " + currentPage)  // for debugging purpose
    }
  });
}

// Call the function when the page loads
setActivePage();

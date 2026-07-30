// FROGAI presale site interactions
(function () {
  'use strict';

  // ===== Config =====
  const CONFIG = {
    sharePriceBNB: 0.1,
    tokensPerShare: 100000,
    maxSharesPerWallet: 20, // 2 BNB cap
    totalShares: 5000, // 500M tokens / 100k
    presaleAddress: '0x0000000000000000000000000000000000000000', // Replace with real contract
  };

  // ===== DOM refs =====
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const connectBtn = document.getElementById('connectBtn');
  const walletInfo = document.getElementById('walletInfo');
  const walletAddress = document.getElementById('walletAddress');
  const shareInput = document.getElementById('shareInput');
  const minusBtn = document.getElementById('minusBtn');
  const plusBtn = document.getElementById('plusBtn');
  const bnbCost = document.getElementById('bnbCost');
  const tokenGet = document.getElementById('tokenGet');
  const buyBtn = document.getElementById('buyBtn');
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  const soldShares = document.getElementById('soldShares');
  const raisedBNB = document.getElementById('raisedBNB');

  let connectedAccount = null;

  // ===== Mobile menu =====
  function toggleMenu() {
    const open = menuToggle.classList.toggle('open');
    navLinks.classList.toggle('open', open);
  }
  menuToggle.addEventListener('click', toggleMenu);
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
  }));

  // ===== Nav scroll effect =====
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // ===== FAQ accordion =====
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ===== Wallet connect =====
  function formatAddress(addr) {
    return addr.slice(0, 6) + '…' + addr.slice(-4);
  }

  async function connectWallet() {
    if (!window.ethereum) {
      alert('请安装 MetaMask、Trust Wallet 或其他支持 BNB Chain 的钱包。');
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      if (accounts && accounts.length) {
        connectedAccount = accounts[0];
        walletAddress.textContent = formatAddress(connectedAccount);
        connectBtn.classList.add('hidden');
        walletInfo.classList.remove('hidden');
      }
    } catch (err) {
      console.error(err);
      alert('连接钱包失败：' + (err.message || '用户取消'));
    }
  }

  if (window.ethereum) {
    window.ethereum.on('accountsChanged', (accounts) => {
      if (accounts.length === 0) {
        connectedAccount = null;
        connectBtn.classList.remove('hidden');
        walletInfo.classList.add('hidden');
      } else {
        connectedAccount = accounts[0];
        walletAddress.textContent = formatAddress(connectedAccount);
      }
    });
  }

  connectBtn.addEventListener('click', connectWallet);

  // ===== Share input logic =====
  function updateBuyMeta() {
    let shares = parseInt(shareInput.value, 10) || 1;
    shares = Math.max(1, Math.min(CONFIG.maxSharesPerWallet, shares));
    shareInput.value = shares;
    const bnb = (shares * CONFIG.sharePriceBNB).toFixed(1);
    const tokens = (shares * CONFIG.tokensPerShare).toLocaleString();
    bnbCost.textContent = bnb + ' BNB';
    tokenGet.textContent = tokens + ' FROGAI';
  }

  shareInput.addEventListener('input', updateBuyMeta);
  minusBtn.addEventListener('click', () => {
    shareInput.value = Math.max(1, parseInt(shareInput.value, 10) - 1 || 1);
    updateBuyMeta();
  });
  plusBtn.addEventListener('click', () => {
    shareInput.value = Math.min(CONFIG.maxSharesPerWallet, (parseInt(shareInput.value, 10) || 1) + 1);
    updateBuyMeta();
  });

  // ===== Buy =====
  buyBtn.addEventListener('click', async () => {
    if (!connectedAccount) {
      alert('请先连接钱包。');
      return;
    }
    const shares = parseInt(shareInput.value, 10) || 1;
    if (shares < 1 || shares > CONFIG.maxSharesPerWallet) {
      alert(`每账户限购 ${CONFIG.maxSharesPerWallet} 份（${CONFIG.maxSharesPerWallet * CONFIG.sharePriceBNB} BNB）`);
      return;
    }
    const value = (shares * CONFIG.sharePriceBNB).toFixed(3);
    alert(`预售合约地址尚未配置。\n\n当前模拟请求：\n购买 ${shares} 份，支付 ${value} BNB。\n\n请将合约地址更新为真实地址后重新部署。`);
    // Example real implementation:
    // await window.ethereum.request({
    //   method: 'eth_sendTransaction',
    //   params: [{ from: connectedAccount, to: CONFIG.presaleAddress, value: '0x' + (value * 1e18).toString(16) }]
    // });
  });

  // ===== Progress animation =====
  function setProgress(sold) {
    const pct = Math.min(100, Math.max(0, (sold / CONFIG.totalShares) * 100));
    progressFill.style.width = pct.toFixed(1) + '%';
    progressText.textContent = pct.toFixed(1) + '%';
    soldShares.textContent = `${sold.toLocaleString()} / ${CONFIG.totalShares.toLocaleString()} 份`;
    raisedBNB.textContent = `${(sold * CONFIG.sharePriceBNB).toLocaleString()} / ${(CONFIG.totalShares * CONFIG.sharePriceBNB).toLocaleString()} BNB`;
  }

  // Simulate dynamic progress (replace with real contract call)
  function fetchProgress() {
    // Demo: 0 sold; update when API/contract available
    const sold = 0;
    setProgress(sold);
  }

  // ===== Init =====
  updateBuyMeta();
  fetchProgress();
  // Reveal animation for cards on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.info-card, .liquidity-card, .tax-card, .roadmap-item, .tokenomics-item, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
})();

// FROGAI presale site interactions + i18n
(function () {
  'use strict';

  // ===== i18n =====
  const TRANSLATIONS = {
    zh: {
      'page.title': 'FROGAI — BNB Chain AI MEME 股票概念代币',
      'page.metaDesc': 'FROGAI：首个基于 BNB Chain 的 AI MEME 股票概念代币。总量 10 亿，50% 公平铸造，50% 添加流动性。',
      'nav.presale': '预售',
      'nav.tokenomics': '代币经济',
      'nav.liquidity': '流动性',
      'nav.roadmap': '路线图',
      'nav.faq': 'FAQ',
      'hero.badge': 'BNB Chain Fair Mint',
      'hero.subtitle': 'AI FROG · AI MEME 股票概念代币',
      'hero.desc': '首个基于 BNB Chain 的 AI MEME 股票概念代币。以 AI 为核心、社区为驱动、科技资产叙事为引擎，打造全新 MEME 价值生态。',
      'hero.ctaPrimary': '参与铸造',
      'hero.ctaSecondary': '了解代币经济',
      'hero.statTotal': '总供应量',
      'hero.statMint': '公平铸造',
      'hero.statLiquidity': '流动性池',
      'hero.tag1': 'AI Powered',
      'hero.tag2': 'Built for Future',
      'presale.tag': 'Fair Mint',
      'presale.title': '公平铸造',
      'presale.desc': '每份 10 万枚 FROGAI，售价 0.1 BNB，单账户上限 2 BNB。',
      'presale.cardTitle': '参与铸造',
      'presale.status': '进行中',
      'presale.progress': '铸造进度',
      'presale.priceLabel': '单价',
      'presale.amountLabel': '每份数量',
      'presale.maxLabel': '单账户上限',
      'presale.connect': '连接钱包',
      'presale.inputLabel': '购买份数',
      'presale.inputHint': '1 份 = 0.1 BNB = 100,000 FROGAI',
      'presale.pay': '支付',
      'presale.receive': '获得',
      'presale.buyBtn': '立即铸造',
      'presale.gasNote': '请确保钱包在 BNB Chain 网络，并保留少量 BNB 作为 Gas。',
      'presale.info1Title': '公平启动',
      'presale.info1Desc': '无私募、无团队预留，50% 总量进入公平铸造池。',
      'presale.info2Title': '添加流动性',
      'presale.info2Desc': '50% 代币用于添加流动性，支撑 DEX 交易与价格稳定。',
      'presale.info3Title': 'AI + MEME',
      'presale.info3Desc': 'AI FROG 形象致敬 AI 算力文化，社区驱动，让 AI 与 MEME 碰撞。',
      'presale.info4Title': '燃烧通缩',
      'presale.info4Desc': '未来交易手续费部分回购并销毁，持续减少流通量。',
      'presale.shareUnit': '份',
      'tokenomics.tag': 'Tokenomics',
      'tokenomics.title': '代币经济',
      'tokenomics.desc': '总量 1,000,000,000 FROGAI，分配透明。',
      'tokenomics.donutLabel': 'FROGAI',
      'tokenomics.mintTitle': '公平铸造池',
      'tokenomics.mintDesc': '500,000,000 FROGAI（50%）用于本次公开铸造。',
      'tokenomics.liqTitle': '流动性池',
      'tokenomics.liqDesc': '500,000,000 FROGAI（50%）用于添加流动性。',
      'tax.tag': 'Transaction Tax',
      'tax.title': '交易税',
      'tax.desc': '买入与卖出均收取 2% 交易税，持续奖励持有者并回流流动性。',
      'tax.buyTitle': 'Buy Tax',
      'tax.buyDesc': '买入税费',
      'tax.holderTitle': 'Holder Rewards',
      'tax.holderDesc': '持币分红，持续奖励长期持有者',
      'tax.sellTitle': 'Sell Tax',
      'tax.sellDesc': '卖出税费',
      'tax.liqTitle': 'Liquidity Backflow',
      'tax.liqDesc': '自动回流流动性底池，增强稳定性',
      'liquidity.tag': 'Liquidity',
      'liquidity.title': '流动性机制',
      'liquidity.desc': '50% 代币用于添加流动性，支撑公平交易与价格发现。',
      'liquidity.card1Title': '流动性锁定',
      'liquidity.card1Desc': '铸造结束后，50% 代币按既定计划注入 PancakeSwap 等 DEX 流动性池。',
      'liquidity.card2Title': '交易深度',
      'liquidity.card2Desc': '充足的流动性支撑低滑点交易，确保公平价格发现与顺畅兑换。',
      'liquidity.card3Title': '生态增长',
      'liquidity.card3Desc': '后续交易手续费持续回购并注入流动性，推动长期生态健康发展。',
      'liquidity.disclaimer': '所有铸造的 BNB 将全部用于添加流动性。铸造结束后剩余的代币将全部销毁。',
      'roadmap.tag': 'Roadmap',
      'roadmap.title': '路线图',
      'roadmap.phase1Tag': 'Phase 1',
      'roadmap.phase1Title': 'Genesis 铸造',
      'roadmap.phase1Desc': '公平铸造启动，建立社区，完成初始流动性布局。',
      'roadmap.phase2Tag': 'Phase 2',
      'roadmap.phase2Title': '上线 DEX',
      'roadmap.phase2Desc': '在 PancakeSwap 等 BNB Chain DEX 上线交易，添加流动性。',
      'roadmap.phase3Tag': 'Phase 3',
      'roadmap.phase3Title': '流动性与燃烧',
      'roadmap.phase3Desc': '添加 PancakeSwap 流动性池并上线交易手续费回购销毁机制。',
      'roadmap.phase4Tag': 'Phase 4',
      'roadmap.phase4Title': 'AI 生态扩展',
      'roadmap.phase4Desc': '推出 NFT、AI 算力主题社区活动与合作伙伴计划。',
      'faq.tag': 'FAQ',
      'faq.title': '常见问题',
      'faq.q1': '如何参与 FROGAI 铸造？',
      'faq.a1': '使用支持 BNB Chain 的钱包（如 MetaMask、Trust Wallet），连接本页面，输入购买份数并确认交易即可。每份 0.1 BNB，单账户上限 2 BNB。',
      'faq.q2': 'FROGAI 总量是多少？',
      'faq.a2': '总量固定 1,000,000,000 枚（10 亿），其中 50% 用于公平铸造，50% 用于添加流动性。',
      'faq.q3': '流动性如何添加？',
      'faq.a3': '公平铸造结束后，50% 代币将用于在 PancakeSwap 等 DEX 添加流动性，并视情况进行锁定。具体方案以社区公告为准。',
      'faq.q4': 'FROGAI 与 NVIDIA 有关系吗？',
      'faq.a4': '没有。FROGAI 是首个基于 BNB Chain 的 AI MEME 股票概念代币，与 NVIDIA Corporation 及其关联公司无任何官方关系。相关奖励活动权益由社区运营，不构成任何证券或股票承诺。',
      'footer.copy': '© 2026 FROGAI Community. 仅供娱乐，不构成投资建议。',
      'footer.twitter': 'Twitter / X',
      'footer.telegram': 'Telegram',
      'footer.github': 'GitHub',
      'wallet.install': '请安装 MetaMask、Trust Wallet 或其他支持 BNB Chain 的钱包。',
      'wallet.fail': '连接钱包失败',
      'wallet.cancel': '用户取消',
      'buy.noWallet': '请先连接钱包。',
      'buy.limit': '每账户限购 {max} 份（{bnb} BNB）。',
      'wallet.status': '已连接',
      'wallet.network': '网络',
      'wallet.balance': '余额',
      'buy.alertTitle': '预售合约地址尚未配置。',
      'buy.alertBody': '当前模拟请求：\n购买 {shares} 份，支付 {bnb} BNB。\n\n请将合约地址更新为真实地址后重新部署。'
    },
    en: {
      'page.title': 'FROGAI — BNB Chain AI MEME Stock Concept Token',
      'page.metaDesc': 'FROGAI: the first AI MEME stock concept token on BNB Chain. Total supply 1 billion, 50% fair mint, 50% added to liquidity.',
      'nav.presale': 'Presale',
      'nav.tokenomics': 'Tokenomics',
      'nav.liquidity': 'Liquidity',
      'nav.roadmap': 'Roadmap',
      'nav.faq': 'FAQ',
      'hero.badge': 'BNB Chain Fair Mint',
      'hero.subtitle': 'AI FROG · AI MEME Stock Concept Token',
      'hero.desc': 'The first AI MEME stock concept token on BNB Chain. Powered by AI, driven by the community, and fueled by tech asset narratives to build a new MEME value ecosystem.',
      'hero.ctaPrimary': 'Join Mint',
      'hero.ctaSecondary': 'Tokenomics',
      'hero.statTotal': 'Total Supply',
      'hero.statMint': 'Fair Mint',
      'hero.statLiquidity': 'Liquidity Pool',
      'hero.tag1': 'AI Powered',
      'hero.tag2': 'Built for Future',
      'presale.tag': 'Fair Mint',
      'presale.title': 'Fair Mint',
      'presale.desc': '100,000 FROGAI per share, 0.1 BNB per share, max 2 BNB per account.',
      'presale.cardTitle': 'Join Mint',
      'presale.status': 'Live',
      'presale.progress': 'Mint Progress',
      'presale.priceLabel': 'Price',
      'presale.amountLabel': 'Per Share',
      'presale.maxLabel': 'Max Per Account',
      'presale.connect': 'Connect Wallet',
      'presale.inputLabel': 'Shares',
      'presale.inputHint': '1 share = 0.1 BNB = 100,000 FROGAI',
      'presale.pay': 'Pay',
      'presale.receive': 'Receive',
      'presale.buyBtn': 'Mint Now',
      'presale.gasNote': 'Make sure your wallet is on BNB Chain and keep some BNB for gas.',
      'presale.info1Title': 'Fair Launch',
      'presale.info1Desc': 'No private sale, no team allocation. 50% of total supply enters the fair mint pool.',
      'presale.info2Title': 'Add Liquidity',
      'presale.info2Desc': '50% of tokens are used for liquidity, supporting DEX trading and price stability.',
      'presale.info3Title': 'AI + MEME',
      'presale.info3Desc': 'AI FROG image pays tribute to AI computing culture. Community-driven, where AI and MEME collide.',
      'presale.info4Title': 'Burn Deflation',
      'presale.info4Desc': 'Future trading fees partially buy back and burn, continuously reducing circulating supply.',
      'presale.shareUnit': 'shares',
      'tokenomics.tag': 'Tokenomics',
      'tokenomics.title': 'Tokenomics',
      'tokenomics.desc': 'Total supply 1,000,000,000 FROGAI, transparent allocation.',
      'tokenomics.donutLabel': 'FROGAI',
      'tokenomics.mintTitle': 'Fair Mint Pool',
      'tokenomics.mintDesc': '500,000,000 FROGAI (50%) for public mint.',
      'tokenomics.liqTitle': 'Liquidity Pool',
      'tokenomics.liqDesc': '500,000,000 FROGAI (50%) added to liquidity.',
      'tax.tag': 'Transaction Tax',
      'tax.title': 'Transaction Tax',
      'tax.desc': '2% tax on buy and sell transactions, continuously rewarding holders and reflowing liquidity.',
      'tax.buyTitle': 'Buy Tax',
      'tax.buyDesc': 'Buy tax',
      'tax.holderTitle': 'Holder Rewards',
      'tax.holderDesc': 'Hold to earn, continuous rewards for long-term holders',
      'tax.sellTitle': 'Sell Tax',
      'tax.sellDesc': 'Sell tax',
      'tax.liqTitle': 'Liquidity Backflow',
      'tax.liqDesc': 'Auto-reflow to liquidity pool, enhancing stability',
      'liquidity.tag': 'Liquidity',
      'liquidity.title': 'Liquidity Mechanism',
      'liquidity.desc': '50% of tokens used for liquidity, supporting fair trading and price discovery.',
      'liquidity.card1Title': 'Liquidity Lock',
      'liquidity.card1Desc': 'After minting ends, 50% of tokens are injected into DEX liquidity pools such as PancakeSwap according to plan.',
      'liquidity.card2Title': 'Trading Depth',
      'liquidity.card2Desc': 'Adequate liquidity supports low-slippage trading and ensures fair price discovery and smooth swaps.',
      'liquidity.card3Title': 'Ecosystem Growth',
      'liquidity.card3Desc': 'Trading fees continuously buy back and inject liquidity, driving long-term ecosystem health.',
      'liquidity.disclaimer': 'All BNB raised from minting will be used to add liquidity. Any remaining tokens after the mint ends will be burned.',
      'roadmap.tag': 'Roadmap',
      'roadmap.title': 'Roadmap',
      'roadmap.phase1Tag': 'Phase 1',
      'roadmap.phase1Title': 'Genesis Mint',
      'roadmap.phase1Desc': 'Launch fair mint, build community, complete initial liquidity layout.',
      'roadmap.phase2Tag': 'Phase 2',
      'roadmap.phase2Title': 'DEX Listing',
      'roadmap.phase2Desc': 'List on PancakeSwap and other BNB Chain DEXs, add liquidity.',
      'roadmap.phase3Tag': 'Phase 3',
      'roadmap.phase3Title': 'Liquidity & Burn',
      'roadmap.phase3Desc': 'Add PancakeSwap liquidity pool and launch trading fee buyback burn mechanism.',
      'roadmap.phase4Tag': 'Phase 4',
      'roadmap.phase4Title': 'AI Ecosystem Expansion',
      'roadmap.phase4Desc': 'Launch NFTs, AI computing-themed community events, and partner programs.',
      'faq.tag': 'FAQ',
      'faq.title': 'FAQ',
      'faq.q1': 'How to participate in FROGAI mint?',
      'faq.a1': 'Use a BNB Chain wallet (such as MetaMask or Trust Wallet), connect to this page, enter the number of shares, and confirm the transaction. 0.1 BNB per share, max 2 BNB per account.',
      'faq.q2': 'What is the total supply of FROGAI?',
      'faq.a2': 'Fixed total supply of 1,000,000,000 (1 billion), with 50% for fair mint and 50% for liquidity.',
      'faq.q3': 'How is liquidity added?',
      'faq.a3': 'After the fair mint ends, 50% of tokens will be used to add liquidity on DEXs such as PancakeSwap, and may be locked. Details will be announced by the community.',
      'faq.q4': 'Is FROGAI affiliated with NVIDIA?',
      'faq.a4': 'No. FROGAI is the first AI MEME stock concept token on BNB Chain and has no official relationship with NVIDIA Corporation or its affiliates. Related reward rights are community-operated and do not constitute any securities or stock promises.',
      'footer.copy': '© 2026 FROGAI Community. For entertainment only, not investment advice.',
      'footer.twitter': 'Twitter / X',
      'footer.telegram': 'Telegram',
      'footer.github': 'GitHub',
      'wallet.install': 'Please install MetaMask, Trust Wallet, or another BNB Chain wallet.',
      'wallet.fail': 'Failed to connect wallet',
      'wallet.cancel': 'User cancelled',
      'buy.noWallet': 'Please connect your wallet first.',
      'buy.limit': 'Max {max} shares per account ({bnb} BNB).',
      'wallet.status': 'Connected',
      'wallet.network': 'Network',
      'wallet.balance': 'Balance',
      'buy.alertTitle': 'Presale contract address not configured.',
      'buy.alertBody': 'Current simulated request:\nBuy {shares} shares, pay {bnb} BNB.\n\nPlease update the contract address to a real one before redeploying.'
    }
  };

  let currentLang = localStorage.getItem('frogai-lang') || 'zh';

  function t(key, params = {}) {
    let text = TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS.zh?.[key] || key;
    Object.keys(params).forEach(k => {
      text = text.replace(new RegExp('{' + k + '}', 'g'), params[k]);
    });
    return text;
  }

  function updateTranslations() {
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const attr = el.getAttribute('data-i18n-attr');
      if (attr) {
        el.setAttribute(attr, t(key));
      } else if (el.hasAttribute('data-i18n-html')) {
        el.innerHTML = t(key);
      } else {
        el.textContent = t(key);
      }
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      if (!el.hasAttribute('data-i18n')) {
        el.innerHTML = t(el.getAttribute('data-i18n-html'));
      }
    });
    document.querySelectorAll('.lang-option').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });
  }

  function setLang(lang) {
    if (TRANSLATIONS[lang]) {
      currentLang = lang;
      localStorage.setItem('frogai-lang', lang);
      updateTranslations();
      updateBuyMeta();
      fetchProgress();
    }
  }

  // ===== Config =====
  const CONFIG = {
    sharePriceBNB: 0.1,
    tokensPerShare: 100000,
    maxSharesPerWallet: 20,
    totalShares: 5000,
    presaleAddress: '0x0000000000000000000000000000000000000000',
  };

  // ===== DOM refs =====
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const langToggle = document.getElementById('langToggle');
  const connectBtn = document.getElementById('connectBtn');
  const walletInfo = document.getElementById('walletInfo');
  const walletAddress = document.getElementById('walletAddress');
  const walletNetwork = document.getElementById('walletNetwork');
  const walletBalance = document.getElementById('walletBalance');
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

  // ===== Language toggle =====
  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setLang(btn.getAttribute('data-lang'));
    });
  });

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

  function getChainName(chainId) {
    const id = parseInt(chainId, 16);
    const map = {
      1: 'Ethereum',
      56: 'BNB Chain',
      97: 'BNB Chain Testnet',
      137: 'Polygon',
      42161: 'Arbitrum',
      10: 'Optimism'
    };
    return map[id] || ('Chain ' + id);
  }

  async function updateWalletInfo(account) {
    if (!account || !window.ethereum) return;
    walletAddress.textContent = formatAddress(account);
    walletNetwork.textContent = '...';
    walletBalance.textContent = '-- BNB';
    try {
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      walletNetwork.textContent = getChainName(chainId);
      const balanceHex = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [account, 'latest']
      });
      const balance = parseInt(balanceHex, 16) / 1e18;
      walletBalance.textContent = balance.toFixed(4) + ' BNB';
    } catch (err) {
      console.error(err);
      walletNetwork.textContent = 'BNB Chain';
      walletBalance.textContent = '-- BNB';
    }
  }

  async function connectWallet() {
    if (!window.ethereum) {
      alert(t('wallet.install'));
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      if (accounts && accounts.length) {
        connectedAccount = accounts[0];
        connectBtn.classList.add('hidden');
        walletInfo.classList.remove('hidden');
        await updateWalletInfo(connectedAccount);
      }
    } catch (err) {
      console.error(err);
      alert(t('wallet.fail') + '：' + (err.message || t('wallet.cancel')));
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
        updateWalletInfo(connectedAccount);
      }
    });
    window.ethereum.on('chainChanged', () => {
      if (connectedAccount) updateWalletInfo(connectedAccount);
    });
  }

  connectBtn.addEventListener('click', connectWallet);

  // ===== Share input logic =====
  function updateBuyMeta() {
    let shares = parseInt(shareInput.value, 10) || 1;
    shares = Math.max(1, Math.min(CONFIG.maxSharesPerWallet, shares));
    shareInput.value = shares;
    const bnb = (shares * CONFIG.sharePriceBNB).toFixed(1);
    const tokens = (shares * CONFIG.tokensPerShare).toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'en');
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
      alert(t('buy.noWallet'));
      return;
    }
    const shares = parseInt(shareInput.value, 10) || 1;
    if (shares < 1 || shares > CONFIG.maxSharesPerWallet) {
      alert(t('buy.limit', { max: CONFIG.maxSharesPerWallet, bnb: CONFIG.maxSharesPerWallet * CONFIG.sharePriceBNB }));
      return;
    }
    const value = (shares * CONFIG.sharePriceBNB).toFixed(3);
    alert(t('buy.alertTitle') + '\n\n' + t('buy.alertBody', { shares, bnb: value }));
  });

  // ===== Progress animation =====
  function setProgress(sold) {
    const pct = Math.min(100, Math.max(0, (sold / CONFIG.totalShares) * 100));
    progressFill.style.width = pct.toFixed(1) + '%';
    progressText.textContent = pct.toFixed(1) + '%';
    soldShares.textContent = `${sold.toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'en')} / ${CONFIG.totalShares.toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'en')} ${t('presale.shareUnit')}`;
    raisedBNB.textContent = `${(sold * CONFIG.sharePriceBNB).toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'en')} / ${(CONFIG.totalShares * CONFIG.sharePriceBNB).toLocaleString(currentLang === 'zh' ? 'zh-CN' : 'en')} BNB`;
  }

  function fetchProgress() {
    const sold = 0;
    setProgress(sold);
  }

  // ===== Reveal animation =====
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

  // ===== Init =====
  updateTranslations();
  updateBuyMeta();
  fetchProgress();
})();

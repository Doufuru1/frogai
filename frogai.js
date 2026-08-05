// FROGAI launchpad site interactions + i18n
(function () {
  'use strict';

  // ===== i18n =====
  const TRANSLATIONS = {
    zh: {
      'page.title': 'FROGAI — BNB Chain AI MEME 股票概念代币',
      'page.metaDesc': 'FROGAI：首个基于 BNB Chain 的 AI MEME 股票概念代币。总量 10 亿，50% 公平启动，50% 添加流动性。',
      'nav.launchpad': '发射平台',
      'nav.tokenomics': '代币经济',
      'nav.liquidity': '流动性',
      'nav.roadmap': '路线图',
      'nav.faq': 'FAQ',
      'hero.badge': 'BNB Chain Fair Launch',
      'hero.subtitle': 'AI FROG · AI MEME 股票概念代币',
      'hero.desc': '首个基于 BNB Chain 的 AI MEME 股票概念代币。以 AI 为核心、社区为驱动、科技资产叙事为引擎，打造全新 MEME 价值生态。',
      'hero.ctaPrimary': '领取分红',
      'hero.ctaSecondary': '了解代币经济',
      'hero.statTotal': '总供应量',
      'hero.statMint': '公平启动',
      'hero.statLiquidity': '流动性池',
      'hero.tag1': 'AI Powered',
      'hero.tag2': 'Built for Future',
      'launchpad.tag': 'Fair Launch',
      'launchpad.title': 'Flap 发射平台 公平启动',
      'launchpad.desc': 'FROGAI 已在 Flap 发射平台进行公平启动，所有用户可在统一规则下参与，无私募、无团队预留。',
      'launchpad.cardTitle': 'Flap 发射平台',
      'launchpad.status': '公平启动中',
      'launchpad.intro': 'FROGAI 已在 Flap 发射平台完成公平启动。点击下方按钮领取分红，或复制合约地址在 BNB Chain 上查看。',
      'launchpad.totalLabel': '总供应量',
      'launchpad.fairLabel': '公平启动比例',
      'launchpad.liqLabel': '流动性',
      'launchpad.cta': '领取分红',
      'launchpad.caLabel': '合约地址',
      'launchpad.copyBtn': '复制',
      'launchpad.copied': '已复制',
      'launchpad.info1Title': 'Fair Mint',
      'launchpad.info1Highlight': '100% Fair Mint',
      'launchpad.info1Desc': 'No Private Sale · No VC Allocation\n所有用户同一起跑线参与，没有预售、没有机构额度，公平获得代币。',
      'launchpad.info2Title': 'StockFi Rewards',
      'launchpad.info2Highlight': 'Earn Stock Rewards',
      'launchpad.info2Desc': 'Hold & Receive NVDAB\n持币即可获得 NVDAB（英伟达股票代币）分红，让 MEME 与 StockFi 相结合。',
      'launchpad.info3Title': 'Community Driven',
      'launchpad.info3Highlight': 'Community First',
      'launchpad.info3Desc': 'Built by the Community\n社区共建、社区决策，重要事项通过社区反馈与投票决定，让社区真正参与项目发展。',
      'launchpad.info4Title': 'Secure & Transparent',
      'launchpad.info4Highlight': 'Safe & Transparent',
      'launchpad.info4Desc': 'Liquidity & On-chain Verification\n公平发射，链上透明，所有数据公开可验证，致力于提供更安全、更顺畅的交易体验。',
      'tokenomics.tag': 'Tokenomics',
      'tokenomics.title': '代币经济',
      'tokenomics.desc': '总量 1,000,000,000 FROGAI，分配透明。',
      'tokenomics.donutLabel': 'FROGAI',
      'tokenomics.mintTitle': 'Flap 公平发射池',
      'tokenomics.mintDesc': '500,000,000 FROGAI（50%）通过 Flap 发射平台进行公平启动。',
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
      'liquidity.card1Desc': '公平启动结束后，50% 代币按既定计划注入 PancakeSwap 等 DEX 流动性池。',
      'liquidity.card2Title': '交易深度',
      'liquidity.card2Desc': '充足的流动性支撑低滑点交易，确保公平价格发现与顺畅兑换。',
      'liquidity.card3Title': '生态增长',
      'liquidity.card3Desc': '后续交易手续费持续回购并注入流动性，推动长期生态健康发展。',
      'liquidity.disclaimer': '公平启动募集的资金将全部用于添加流动性。结束后未分配的代币将全部销毁。',
      'roadmap.tag': 'Roadmap',
      'roadmap.title': '路线图',
      'roadmap.phase1Tag': 'Phase 1',
      'roadmap.phase1Title': 'Flap 公平发射',
      'roadmap.phase1Desc': '在 Flap 发射平台启动公平发射，建立社区，完成初始流动性布局。',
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
      'faq.q1': '如何参与 FROGAI 公平启动？',
      'faq.a1': '使用支持 BNB Chain 的钱包（如 MetaMask、Trust Wallet），点击「领取分红」按钮前往 Flap 页面，或复制合约地址在 DEX 中查看。',
      'faq.q2': 'FROGAI 总量是多少？',
      'faq.a2': '总量固定 1,000,000,000 枚（10 亿），其中 50% 用于公平启动，50% 用于添加流动性。',
      'faq.q3': '流动性如何添加？',
      'faq.a3': '公平启动结束后，50% 代币将用于在 PancakeSwap 等 DEX 添加流动性，并视情况进行锁定。具体方案以社区公告为准。',
      'faq.q4': 'FROGAI 与 NVIDIA 有关系吗？',
      'faq.a4': '没有。FROGAI 是首个基于 BNB Chain 的 AI MEME 股票概念代币，与 NVIDIA Corporation 及其关联公司无任何官方关系。相关奖励活动权益由社区运营，不构成任何证券或股票承诺。',
      'footer.copy': '© 2026 FROGAI Community. 仅供娱乐，不构成投资建议。',
      'footer.twitter': 'Twitter / X',
      'footer.telegram': 'Telegram',
      'footer.github': 'GitHub',
    },
    en: {
      'page.title': 'FROGAI — BNB Chain AI MEME Stock Concept Token',
      'page.metaDesc': 'FROGAI: the first AI MEME stock concept token on BNB Chain. Total supply 1 billion, 50% fair launch, 50% added to liquidity.',
      'nav.launchpad': 'Launchpad',
      'nav.tokenomics': 'Tokenomics',
      'nav.liquidity': 'Liquidity',
      'nav.roadmap': 'Roadmap',
      'nav.faq': 'FAQ',
      'hero.badge': 'BNB Chain Fair Launch',
      'hero.subtitle': 'AI FROG · AI MEME Stock Concept Token',
      'hero.desc': 'The first AI MEME stock concept token on BNB Chain. Powered by AI, driven by the community, and fueled by tech asset narratives to build a new MEME value ecosystem.',
      'hero.ctaPrimary': 'Claim Dividends',
      'hero.ctaSecondary': 'Tokenomics',
      'hero.statTotal': 'Total Supply',
      'hero.statMint': 'Fair Launch',
      'hero.statLiquidity': 'Liquidity Pool',
      'hero.tag1': 'AI Powered',
      'hero.tag2': 'Built for Future',
      'launchpad.tag': 'Fair Launch',
      'launchpad.title': 'Flap Launchpad Fair Launch',
      'launchpad.desc': 'FROGAI is now live on the Flap launchpad for a fair launch. All users can participate under unified rules with no private sale and no team allocation.',
      'launchpad.cardTitle': 'Flap Launchpad',
      'launchpad.status': 'Fair Launch Live',
      'launchpad.intro': 'FROGAI has completed its fair launch on the Flap launchpad. Click the button below to claim dividends, or copy the contract address to view on BNB Chain.',
      'launchpad.totalLabel': 'Total Supply',
      'launchpad.fairLabel': 'Fair Launch Allocation',
      'launchpad.liqLabel': 'Liquidity',
      'launchpad.cta': 'Claim Dividends',
      'launchpad.caLabel': 'Contract Address',
      'launchpad.copyBtn': 'Copy',
      'launchpad.copied': 'Copied',
      'launchpad.info1Title': 'Fair Mint',
      'launchpad.info1Highlight': '100% Fair Mint',
      'launchpad.info1Desc': 'No Private Sale · No VC Allocation\nEveryone starts from the same line. No presale, no institutional allocation — fair token distribution for all.',
      'launchpad.info2Title': 'StockFi Rewards',
      'launchpad.info2Highlight': 'Earn Stock Rewards',
      'launchpad.info2Desc': 'Hold & Receive NVDAB\nHold tokens to receive NVDAB (NVIDIA stock token) dividends, combining MEME with StockFi.',
      'launchpad.info3Title': 'Community Driven',
      'launchpad.info3Highlight': 'Community First',
      'launchpad.info3Desc': 'Built by the Community\nCommunity-built and community-governed. Important decisions are made through community feedback and voting.',
      'launchpad.info4Title': 'Secure & Transparent',
      'launchpad.info4Highlight': 'Safe & Transparent',
      'launchpad.info4Desc': 'Liquidity & On-chain Verification\nFair launch with on-chain transparency. All data is publicly verifiable, delivering a safer and smoother trading experience.',
      'tokenomics.tag': 'Tokenomics',
      'tokenomics.title': 'Tokenomics',
      'tokenomics.desc': 'Total supply 1,000,000,000 FROGAI, transparent allocation.',
      'tokenomics.donutLabel': 'FROGAI',
      'tokenomics.mintTitle': 'Flap Fair Launch Pool',
      'tokenomics.mintDesc': '500,000,000 FROGAI (50%) distributed via Flap launchpad fair launch.',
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
      'liquidity.card1Desc': 'After the fair launch ends, 50% of tokens are injected into DEX liquidity pools such as PancakeSwap according to plan.',
      'liquidity.card2Title': 'Trading Depth',
      'liquidity.card2Desc': 'Adequate liquidity supports low-slippage trading and ensures fair price discovery and smooth swaps.',
      'liquidity.card3Title': 'Ecosystem Growth',
      'liquidity.card3Desc': 'Trading fees continuously buy back and inject liquidity, driving long-term ecosystem health.',
      'liquidity.disclaimer': 'All funds raised from the fair launch will be used to add liquidity. Any undistributed tokens after launch ends will be burned.',
      'roadmap.tag': 'Roadmap',
      'roadmap.title': 'Roadmap',
      'roadmap.phase1Tag': 'Phase 1',
      'roadmap.phase1Title': 'Flap Fair Launch',
      'roadmap.phase1Desc': 'Launch fair launch on Flap, build community, complete initial liquidity layout.',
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
      'faq.q1': 'How to participate in the FROGAI fair launch?',
      'faq.a1': 'Use a BNB Chain wallet such as MetaMask or Trust Wallet, click the "Claim Dividends" button to go to the Flap page, or copy the contract address to view on a DEX.',
      'faq.q2': 'What is the total supply of FROGAI?',
      'faq.a2': 'Fixed total supply of 1,000,000,000 (1 billion), with 50% for fair launch and 50% for liquidity.',
      'faq.q3': 'How is liquidity added?',
      'faq.a3': 'After the fair launch ends, 50% of tokens will be used to add liquidity on DEXs such as PancakeSwap, and may be locked. Details will be announced by the community.',
      'faq.q4': 'Is FROGAI affiliated with NVIDIA?',
      'faq.a4': 'No. FROGAI is the first AI MEME stock concept token on BNB Chain and has no official relationship with NVIDIA Corporation or its affiliates. Related reward rights are community-operated and do not constitute any securities or stock promises.',
      'footer.copy': '© 2026 FROGAI Community. For entertainment only, not investment advice.',
      'footer.twitter': 'Twitter / X',
      'footer.telegram': 'Telegram',
      'footer.github': 'GitHub',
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
    }
  }

  // ===== DOM refs =====
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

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

  // ===== Copy CA =====
  const caValue = document.getElementById('caValue');
  const copyBtn = document.getElementById('copyCA');
  if (caValue && copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(caValue.textContent.trim());
        copyBtn.classList.add('copied');
        copyBtn.textContent = t('launchpad.copied') || '已复制';
        setTimeout(() => {
          copyBtn.classList.remove('copied');
          copyBtn.textContent = t('launchpad.copyBtn') || '复制';
        }, 2000);
      } catch (err) {
        console.error('Copy failed', err);
      }
    });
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

  document.querySelectorAll('.info-card, .liquidity-card, .tax-card, .roadmap-item, .tokenomics-item, .faq-item, .launchpad-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // ===== Init =====
  updateTranslations();
})();

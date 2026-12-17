/**
 * PUSAT DATA WEBSITE @vanzasr (Satu file untuk semua halaman)
 * Cukup edit bagian profile, socials, mediaKit, dan posts di bawah ini.
 * Perubahan otomatis berlaku di: index.html, about.html, works.html, dan contacts.html
 */
window.SITE_DATA = {
  profile: {
    name: 'Vanzanie Salsa Riffansa',
    shortName: 'Vanzanie',
    handle: '@vanzasr',
    location: 'Bandung, Jawa Barat',
    email: 'riffansa13@gmail.com',
    year: '2026',
    statusText: 'Open to collab & roles',
  },

  // Semua tautan akun utama & Resume (dipakai seragam di footer semua halaman)
  socials: {
    tiktok: 'https://www.tiktok.com/@vanzasr',
    instagram: 'https://www.instagram.com/vanzasr',
    linkedin: 'https://www.linkedin.com/in/USERNAME-LINKEDIN-KAMU', // <-- Ganti dengan URL LinkedIn aslimu
    // Isi dengan link PDF CV (mis. "./cv-vanzanie.pdf" atau link Google Drive).
    // Jika dibiarkan kosong (""), klik Resume akan menuju about.html#resume / cetak CV.
    resumeUrl: '',
  },

  // Angka Media Kit (otomatis tampil di works.html)
  mediaKit: {
    followers: '1.500+',
    engagementRate: '[Isi ER%]',
    avgViews: '[Avg Views]',
    locationLabel: 'Bandung',
  },

  /**
   * DAFTAR SEMUA POSTINGAN / KARYA
   * - Tambah postingan baru cukup salin 1 blok { ... } di bawah ini.
   * - url      : ganti dengan link langsung postingan TikTok / Instagram-mu.
   * - platform : "TikTok" atau "Instagram"
   * - category : "brand" | "personal" | "beauty" | "tech"
   * - image    : isi path/link thumbnail (mis. "./karya-1.jpg") atau kosongkan "" untuk cover pastel otomatis.
   * - preset   : "editorial" | "sunlit" | "golden" | "tech" | "beauty" | "ugc" (dipakai jika image kosong).
   */
  posts: [
    {
      id: 'post-1',
      title: '[Nama Brand Collab #1]',
      platform: 'Instagram',
      category: 'brand',
      categoryLabel: 'Brand Collab',
      deliverables: '1 Reels + 2 Story',
      metric: '[Isi Views / Engagement]',
      desc: 'Integrasi soft-selling produk dalam keseharian yang terasa natural. Ganti deskripsi ini dengan brief, konsep hook, dan hasil kampanye.',
      url: 'https://www.instagram.com/vanzasr', // <-- Ganti ke link postingan IG asli
      image: '',
      preset: 'editorial',
    },
    {
      id: 'post-2',
      title: '[Judul Daily Vlog]',
      platform: 'TikTok',
      category: 'personal',
      categoryLabel: 'Daily Vlog',
      deliverables: 'Short-Form Video',
      metric: '[Isi Views / Likes]',
      desc: 'Vlog keseharian di Bandung dengan transisi rapi, pencahayaan hangat, dan voice-over ringan yang terasa dekat dengan penonton.',
      url: 'https://www.tiktok.com/@vanzasr', // <-- Ganti ke link video TikTok asli
      image: '',
      preset: 'sunlit',
    },
    {
      id: 'post-3',
      title: '[Judul Beauty & GRWM]',
      platform: 'Instagram',
      category: 'beauty',
      categoryLabel: 'Beauty & Fashion',
      deliverables: 'Reels & Styling',
      metric: '[Isi Views / Saves]',
      desc: 'Padu padan kasual dan rutinitas perawatan diri dengan visual lembut yang mudah diikuti serta tinggi tingkat simpan (saves).',
      url: 'https://www.instagram.com/vanzasr', // <-- Ganti ke link Reels asli
      image: '',
      preset: 'golden',
    },
    {
      id: 'post-4',
      title: '[Judul Tech & Edukasi]',
      platform: 'TikTok',
      category: 'tech',
      categoryLabel: 'Tech & Edu',
      deliverables: 'Tutorial / Review',
      metric: '[Isi Views / Shares]',
      desc: 'Penjelasan fitur aplikasi dan tips digital secara praktis dalam format langkah demi langkah yang mudah dipahami.',
      url: 'https://www.tiktok.com/@vanzasr', // <-- Ganti ke link video TikTok asli
      image: '',
      preset: 'tech',
    },
    {
      id: 'post-5',
      title: '[Nama Brand Collab #2]',
      platform: 'Instagram',
      category: 'brand',
      categoryLabel: 'Brand Collab',
      deliverables: '1 TikTok + Mirror IG',
      metric: '[Isi Campaign / Hasil]',
      desc: 'Ulasan produk jujur dan estetik dengan fokus pada tekstur, cara pakai, dan kesan pemakaian harian.',
      url: 'https://www.instagram.com/vanzasr', // <-- Ganti ke link postingan IG asli
      image: '',
      preset: 'beauty',
    },
    {
      id: 'post-6',
      title: '[Nama Brand Collab #3]',
      platform: 'TikTok',
      category: 'brand',
      categoryLabel: 'UGC',
      deliverables: 'Aset Vertikal 9:16',
      metric: '[Isi Campaign / Feedback]',
      desc: 'Produksi aset video vertikal UGC siap tayang untuk akun media sosial maupun kebutuhan iklan digital brand.',
      url: 'https://www.tiktok.com/@vanzasr', // <-- Ganti ke link video TikTok asli
      image: '',
      preset: 'ugc',
    },
  ],
};

/* ============ MESIN PENGHUBUNG OTOMATIS (TIDAK PERLU DIUBAH) ============ */
(function () {
  var DATA = window.SITE_DATA;

  function safeUrl(raw) {
    if (!raw || typeof raw !== 'string') return '#';
    var s = raw.trim();
    if (/^(https?:\/\/|mailto:|\.\/|\/|#)/i.test(s)) return s;
    return '#';
  }
  window.siteSafeUrl = safeUrl;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  // Generator artwork cover pastel (dipakai di works.html jika image kosong)
  window.buildWorkArtwork = function (preset, imageUrl, altText) {
    var inner = el('div', 'work-thumb-inner');

    if (preset === 'sunlit') {
      inner.classList.add('art-sunlit');
      var glow = el('div', 'sunlit-glow');
      var frame = el('div', 'sunlit-frame');
      var tag = el('span', 'art-minimal-tag', 'Bandung Journal');
      glow.setAttribute('aria-hidden', 'true');
      frame.setAttribute('aria-hidden', 'true');
      inner.appendChild(glow);
      inner.appendChild(frame);
      inner.appendChild(tag);
    } else if (preset === 'golden') {
      inner.classList.add('art-golden');
      var o1 = el('div', 'golden-orb-1');
      var o2 = el('div', 'golden-orb-2');
      var gt = el('span', 'art-minimal-tag', 'Golden Hour Look');
      o1.setAttribute('aria-hidden', 'true');
      o2.setAttribute('aria-hidden', 'true');
      inner.appendChild(o1);
      inner.appendChild(o2);
      inner.appendChild(gt);
    } else if (preset === 'tech') {
      inner.classList.add('art-tech');
      var phone = el('div', 'tech-phone');
      var scr = el('div', 'tech-phone-screen');
      scr.appendChild(el('span', 'tech-pill', 'TIPS'));
      var lines = el('div', 'tech-lines');
      lines.appendChild(el('span'));
      lines.appendChild(el('span'));
      lines.appendChild(el('span'));
      scr.appendChild(lines);
      phone.appendChild(scr);
      phone.setAttribute('aria-hidden', 'true');
      inner.appendChild(phone);
    } else if (preset === 'beauty') {
      inner.classList.add('art-beauty');
      var shadow = el('div', 'beauty-shadow');
      var bottle = el('div', 'beauty-bottle');
      bottle.appendChild(el('div', 'beauty-label', 'GLOW'));
      shadow.setAttribute('aria-hidden', 'true');
      bottle.setAttribute('aria-hidden', 'true');
      inner.appendChild(shadow);
      inner.appendChild(bottle);
    } else if (preset === 'ugc') {
      inner.classList.add('art-ugc');
      for (var i = 0; i < 3; i++) {
        var f = el('div', 'ugc-frame');
        f.appendChild(el('span', 'ugc-line short'));
        f.appendChild(el('span', 'ugc-line'));
        f.setAttribute('aria-hidden', 'true');
        inner.appendChild(f);
      }
    } else {
      inner.classList.add('art-editorial');
      var ms = el('div', 'mini-screen');
      var nav = el('div', 'mini-nav');
      nav.appendChild(el('span', 'mini-dot-sm'));
      var bg = el('div', 'mini-bar-group');
      bg.appendChild(el('span', 'mini-bar-sm'));
      bg.appendChild(el('span', 'mini-bar-sm'));
      bg.appendChild(el('span', 'mini-bar-sm'));
      nav.appendChild(bg);
      nav.appendChild(el('span', 'mini-pill-black'));
      ms.appendChild(nav);
      ms.appendChild(el('span', 'mini-eyebrow'));
      var hl = el('div', 'mini-headline');
      hl.textContent = 'Stories that';
      hl.appendChild(document.createElement('br'));
      hl.appendChild(document.createTextNode('actually convert.'));
      ms.appendChild(hl);
      ms.appendChild(el('span', 'mini-sub'));
      ms.setAttribute('aria-hidden', 'true');
      inner.appendChild(ms);
    }

    if (imageUrl && imageUrl.trim()) {
      var img = document.createElement('img');
      img.src = safeUrl(imageUrl);
      img.alt = altText || 'Thumbnail karya';
      img.loading = 'lazy';
      inner.appendChild(img);
    }
    return inner;
  };

  function renderSharedFooter() {
    var footer = document.querySelector('footer.bottombar');
    if (!footer) return;

    var path = window.location.pathname || '';
    var isAboutPage = /about(\.html)?$/i.test(path);
    var hasResumeFile = Boolean(DATA.socials.resumeUrl && DATA.socials.resumeUrl.trim());

    while (footer.firstChild) footer.removeChild(footer.firstChild);

    footer.appendChild(
      el('div', 'copyright', 'Copyright \u00A9 ' + DATA.profile.year + ' by ' + DATA.profile.name + '.')
    );

    var linksWrap = el('div', 'footer-links');
    var items = [
      { label: 'TikTok', href: DATA.socials.tiktok, external: true },
      { label: 'Instagram', href: DATA.socials.instagram, external: true },
      { label: 'LinkedIn', href: DATA.socials.linkedin, external: true },
      {
        label: 'Resume',
        href: hasResumeFile ? DATA.socials.resumeUrl : (isAboutPage ? '#resume' : 'about.html#resume'),
        external: hasResumeFile,
        isResume: true,
      },
    ];

    items.forEach(function (item) {
      var a = el('a', '', item.label);
      a.href = safeUrl(item.href);
      if (item.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      if (item.isResume) {
        a.id = 'btn-footer-resume';
        if (!hasResumeFile && isAboutPage) {
          a.addEventListener('click', function (e) {
            e.preventDefault();
            window.print();
          });
        }
      }
      linksWrap.appendChild(a);
    });

    footer.appendChild(linksWrap);
  }

  function syncSocialElements() {
    // Update elemen bertanda data-social
    ['tiktok', 'instagram', 'linkedin'].forEach(function (key) {
      var url = safeUrl(DATA.socials[key]);
      document.querySelectorAll('a[data-social="' + key + '"]').forEach(function (a) {
        a.href = url;
      });
    });

    // Update email di contacts.html modal bila ada
    var emailValEl = document.getElementById('email-value');
    if (emailValEl) emailValEl.textContent = DATA.profile.email;

    var infoMailto = document.querySelector('#info-modal a[href^="mailto:"]');
    if (infoMailto) {
      infoMailto.href =
        'mailto:' + DATA.profile.email + '?subject=' + encodeURIComponent('Kolaborasi / Inquiry - ' + DATA.profile.handle);
    }

    // Sinkronkan kanal TikTok, Instagram, & tambahkan LinkedIn di modal info contacts.html
    var channelList = document.querySelector('#info-modal .channel-list');
    if (channelList) {
      var hasLinkedin = false;
      channelList.querySelectorAll('a.channel-item').forEach(function (a) {
        var labelEl = a.querySelector('span');
        var label = labelEl ? labelEl.textContent.trim().toLowerCase() : '';
        if (label === 'tiktok') a.href = safeUrl(DATA.socials.tiktok);
        if (label === 'instagram') a.href = safeUrl(DATA.socials.instagram);
        if (label === 'linkedin') {
          a.href = safeUrl(DATA.socials.linkedin);
          hasLinkedin = true;
        }
      });
      if (!hasLinkedin) {
        var liLink = el('a', 'channel-item');
        liLink.href = safeUrl(DATA.socials.linkedin);
        liLink.target = '_blank';
        liLink.rel = 'noopener noreferrer';
        liLink.appendChild(el('span', '', 'LinkedIn'));
        liLink.appendChild(el('span', 'channel-handle', 'Lihat Profil \u2192'));
        var rows = channelList.querySelectorAll('.channel-item');
        if (rows.length >= 2) {
          channelList.insertBefore(liLink, rows[2]);
        } else {
          channelList.appendChild(liLink);
        }
      }
    }

    // Sinkronkan angka Media Kit di works.html
    var mkMap = {
      followers: DATA.mediaKit.followers,
      er: DATA.mediaKit.engagementRate,
      views: DATA.mediaKit.avgViews,
      location: DATA.mediaKit.locationLabel,
    };
    Object.keys(mkMap).forEach(function (k) {
      document.querySelectorAll('[data-mk-stat="' + k + '"]').forEach(function (node) {
        node.textContent = mkMap[k];
      });
    });

    // Jika resumeUrl diisi, sinkronkan tombol View my resume di about.html bila ada
    var viewResumeBtn = document.getElementById('btn-view-resume');
    if (viewResumeBtn && DATA.socials.resumeUrl && DATA.socials.resumeUrl.trim()) {
      viewResumeBtn.addEventListener('click', function () {
        window.open(safeUrl(DATA.socials.resumeUrl), '_blank', 'noopener,noreferrer');
      });
    }
  }

  // Sinkronkan pop-up Works di index.html agar selalu sama dengan daftar postingan
  function syncHomeWorksPopup() {
    var grid = document.querySelector('#win-works .cards-grid');
    if (!grid) return;

    while (grid.firstChild) grid.removeChild(grid.firstChild);

    DATA.posts.forEach(function (post) {
      var card = el('article', 'item-card');
      card.dataset.cat = post.category;

      var tagClass =
        post.category === 'brand' ? 'tag-brand' : (post.category === 'tech' ? 'tag-tech' : 'tag-personal');
      card.appendChild(el('span', 'item-tag ' + tagClass, post.categoryLabel));
      card.appendChild(el('h3', '', post.title));
      card.appendChild(el('p', '', post.desc));

      var meta = el('div', 'item-meta');
      meta.appendChild(el('span', '', post.metric));
      var link = el('a', 'item-link', (post.platform || 'Post') + ' \u2197');
      link.href = safeUrl(post.url);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      meta.appendChild(link);
      card.appendChild(meta);

      grid.appendChild(card);
    });
  }

  function initShared() {
    renderSharedFooter();
    syncSocialElements();
    syncHomeWorksPopup();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShared);
  } else {
    initShared();
  }
})();

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img
            src="/assets/logo/livacord-colored.png"
            alt="Livacord"
            style={{ height: 24, width: 'auto' }}
          />
          <span>· LiveKit WebRTC SFU Tabanlı İletişim Platformu</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <a href="https://intern.truncgil.com" target="_blank" rel="noreferrer">
            Truncgil Stajyer Portalı
          </a>
          <a href="https://uxigl.truncgil.com" target="_blank" rel="noreferrer">
            truncgil-uxigl
          </a>
          <a href="https://github.com/umitunc/livacord" target="_blank" rel="noreferrer">
            GitHub Deposu
          </a>
        </div>
      </div>
    </footer>
  );
}

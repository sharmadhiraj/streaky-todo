const STORES = [
    {platform: "iPhone and iPad", name: "App Store", url: "https://apps.apple.com/us/app/streaky-todo-habit-tracker/id6841301164"},
    {platform: "Android", name: "Google Play", url: "https://play.google.com/store/apps/details?id=np.com.dhirajsharma.streaky_todo"},
];

const Footer = () => (
    <footer className="footer">
        <p className="footer-lead">Take your streaks with you</p>
        <div className="store-cards">
            {STORES.map(({platform, name, url}) => (
                <a key={name} className="store-card" href={url} target="_blank" rel="noreferrer">
                    <span className="meta">{platform}</span>
                    <strong>{name}</strong>
                </a>
            ))}
        </div>
        <p className="credit">
            Made by <a href="https://github.com/sharmadhiraj" target="_blank" rel="noreferrer">Dhiraj Sharma</a>
            {" · "}
            <a href="https://github.com/sharmadhiraj/streaky-todo" target="_blank" rel="noreferrer">Open source on GitHub</a>
        </p>
    </footer>
);

export default Footer;

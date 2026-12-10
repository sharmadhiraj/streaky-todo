const IOS_URL = "https://apps.apple.com/us/app/streaky-todo-habit-tracker/id6841301164";
const PLAY_URL = "https://play.google.com/store/apps/details?id=np.com.dhirajsharma.streaky_todo";

const Footer = () => (
    <footer className="footer">
        <p className="store-links">
            Also on <a href={IOS_URL} target="_blank" rel="noreferrer">App Store</a>
            {" · "}
            <a href={PLAY_URL} target="_blank" rel="noreferrer">Google Play</a>
        </p>
        <p>
            Made by <a href="https://github.com/sharmadhiraj" target="_blank" rel="noreferrer">Dhiraj Sharma</a>
            {" · "}
            <a href="https://github.com/sharmadhiraj/streaky-todo" target="_blank" rel="noreferrer">GitHub</a>
        </p>
    </footer>
);

export default Footer;

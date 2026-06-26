const Footer = () => {
    return(
        <footer className="footer sm:footer-horizontal text-center text-white footer-center bg-blue-500 text-base-content p-4 h-[5vh]">
            <aside>
                <p>Copyright © {new Date().getFullYear()} - Task Tracker</p>
            </aside>
        </footer>
    )
}

export default Footer;
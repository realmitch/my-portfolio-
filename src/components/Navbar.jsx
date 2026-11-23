import { useRef, useEffect } from "react";
import PropTypes from "prop-types";

const Navbar = ({ navOpen }) => {
    const lastActiveLink = useRef(null);
    const activeBox = useRef(null);

    const moveBox = (el) => {
        if (!el || !activeBox.current) return;
        activeBox.current.style.top = el.offsetTop + 'px';
        activeBox.current.style.left = el.offsetLeft + 'px';
        activeBox.current.style.width = el.offsetWidth + 'px';
        activeBox.current.style.height = el.offsetHeight + 'px';
    };

    useEffect(() => {
        const onResize = () => moveBox(lastActiveLink.current);
        onResize();
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const setActive = (el) => {
        if (!el) return;
        lastActiveLink.current?.classList.remove('active');
        el.classList.add('active');
        lastActiveLink.current = el;
        moveBox(el);
    };

    const activeCurrentLink = (event) => setActive(event.currentTarget);

    // Optional: highlight the nav link of the section currently on screen
    useEffect(() => {
        const links = Array.from(document.querySelectorAll('.navbar .nav-link'));
        const sections = links
            .map((l) => document.querySelector(l.getAttribute('href')))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const link = links.find(
                            (l) => l.getAttribute('href') === '#' + entry.target.id
                        );
                        setActive(link);
                    }
                });
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );

        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    const navItems = [
        { label: 'Home', link: '#home', className: 'nav-link active', ref: lastActiveLink },
        { label: 'About', link: '#about', className: 'nav-link' },
        { label: 'Work', link: '#work', className: 'nav-link' },
        { label: 'Reviews', link: '#reviews', className: 'nav-link' },
        { label: 'Contact', link: '#contact', className: 'nav-link md:hidden' }
    ];

    return (
        <nav className={'navbar ' + (navOpen ? 'active' : '')}>
            {navItems.map(({ label, link, className, ref }, key) => (
                <a
                    href={link}
                    key={key}
                    ref={ref}
                    className={className}
                    onClick={activeCurrentLink}
                >
                    {label}
                </a>
            ))}
            <div className="active-box" ref={activeBox}></div>
        </nav>
    )
}

Navbar.propTypes = {
    navOpen: PropTypes.bool.isRequired
}

export default Navbar
import './Navbar.css';
import logo from '../../assets/logo.svg'
import { useState, useRef } from 'react';
import { nav_underline, menu_open, menu_close } from '../../utils/images';
import AnchorLink from 'react-anchor-link-smooth-scroll';
   
const Navbar = () => {
    const [menu, setMenu] = useState('home')
    const menuRef = useRef();

    const openMenu = () => {
        menuRef.current.style.right = '0';
    }

    const closeMenu = () => {
        menuRef.current.style.right = '-350px';
    }

    return (
        <div className='navbar'>
            <img src={logo} alt="logo" />
            <img
                src={menu_open}
                alt="menu_open"
                className='nav-mob-open'
                onClick={openMenu}
            />

            <ul ref={menuRef} className="navbar__menu">
                <img
                    src={menu_close}
                    alt="menu_close"
                    className='nav-mob-close'
                    onClick={closeMenu}
                />

                <li>
                    <AnchorLink className='anchor-link' offset={50} href='#hero'>
                        <p onClick={() => setMenu('home')}>Home</p>
                    </AnchorLink>

                    {menu === 'home' ? <img src={nav_underline} alt='' /> : ''}
                </li>
                <li>
                    <AnchorLink className='anchor-link' offset={50} href='#about'>
                        <p onClick={() => setMenu('about')}>About Me</p>
                    </AnchorLink>

                    {menu === 'about' ? <img src={nav_underline} alt='' /> : ''}
                </li>
                <li>
                    <AnchorLink className='anchor-link' offset={50} href='#services'>
                        <p onClick={() => setMenu('services')}>Services</p>
                    </AnchorLink>

                    {menu === 'services' ? <img src={nav_underline} alt='' /> : ''}
                </li>
                <li>
                    <AnchorLink className='anchor-link' offset={50} href='#mywork'>
                        <p onClick={() => setMenu('portfolio')}>Portfolio</p>
                    </AnchorLink>

                    {menu === 'portfolio' ? <img src={nav_underline} alt='' /> : ''}
                </li>
                <li>
                    <AnchorLink className='anchor-link' offset={50} href='#contact'>
                        <p onClick={() => setMenu('contact')}>Contact</p>
                    </AnchorLink>

                    {menu === 'contact' ? <img src={nav_underline} alt='' /> : ''}
                </li>
            </ul>

            <div className="navbar__connect">Connect With Me</div>
        </div>
    )
}

export default Navbar

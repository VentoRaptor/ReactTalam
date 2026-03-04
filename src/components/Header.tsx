import React from 'react';

function Header() {
    return (
        <header style={{padding: '20px', textAlign: 'center', backgroundColor: '#130909', color: 'white'}}>
            <h1>Niel Talam</h1>
            <p>Bachelor of Science in Information and Communications Technology</p>
            <nav>
                <a href="#about" style={{margin: '0 200px', color: 'white'}}>About</a>
                <a href="#projects" style={{margin: '0 200px', color: 'white',}}>Project</a>
                <a href='#contact' style={{margin: '0 200px', color: 'white'}}>Contact</a>
            </nav>
        </header>
    )
}


export default Header;
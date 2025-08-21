import React from 'react';

function Header() {
  return (
    <header>
      <h1>Aditya Desai Tutoring</h1>
      <p>"Turning complex concepts into simple ideas."</p>
      <img src={`${process.env.PUBLIC_URL}/boy.png`} alt="Aditya" />
    </header>
  );
}

export default Header;

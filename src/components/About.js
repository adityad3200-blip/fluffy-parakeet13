import React from 'react';

function About() {
  return (
    <section>
      <h2>About Aditya</h2>
      <p>
        I am an incoming high school senior in NJ, enrolled in the High Scholars program at Middlesex County College.
        I specialize in Physics and Mathematics, making even the toughest concepts easy to understand.
      </p>
      <img src={`${process.env.PUBLIC_URL}/math.png`} alt="Math" />
      <img src={`${process.env.PUBLIC_URL}/physics.png`} alt="Physics" />
    </section>
  );
}

export default About;

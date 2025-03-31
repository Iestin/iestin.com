import profileImage from '../assets/profile.png';
import './About.css';

function About({ id }: { id: string }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <h2>About Me</h2>
        <div className={'aboutContent'}>
          <div className={'profileImage'}>
            <img src={profileImage} alt="Profile Picture" />
          </div>
          <div className={'aboutText'}>
            <div className={'aboutProfessional'}>
              <h3>Professional Journey</h3>
              <p>
                With over a decade of programming experience since 2011 and professional development
                since 2019, I've cultivated a diverse technical portfolio. While my foundation lies
                in Java, C++, and C#, I've rapidly adapted to modern web technologies, mastering
                JavaScript and frameworks like React and Aurelia.
              </p>
              <p>
                My expertise extends deep into AWS services, where I've worked extensively with
                DynamoDB, ECS, Lambda, API Gateway, and numerous other cloud services. I'm
                well-versed in TypeScript, ElasticCo, and Docker, having contributed to projects of
                various scales both independently and in team settings.
              </p>
              <p>
                Beyond coding, I've taken on leadership roles in training new employees and have
                collaborated directly with company leadership to implement critical features that
                have significantly impacted business success.
              </p>
            </div>
            <div className={'aboutPersonal'}>
              <h3>Beyond the Code</h3>
              <p>
                My life outside of technology is rich with diverse passions. Music has been a
                cornerstone of my life since childhood, shaping who I am today. I'm an avid nature
                enthusiast and wildlife photographer – there's nothing quite like the thrill of
                capturing the perfect shot of a wild animal during a hiking adventure.
              </p>
              <p>
                Despite being selective with food, I'm paradoxically passionate about culinary
                exploration, particularly in fine dining. I'm fascinated by the intersection of
                science and artistry in cuisine, always eager to experience innovative dishes and
                unique flavor combinations.
              </p>
              <p>
                Video games, a passion from my early years, remain a cherished hobby, complementing
                my love for nature and animals. This blend of technical expertise and creative
                pursuits gives me a unique perspective in both my professional and personal life.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

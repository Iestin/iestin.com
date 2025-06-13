import './Experience.css';

function Experience({ id }: { id: string }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <h2>Programming Experience</h2>
        <div className="experience-grid">
          <div className="experience-card">
            <i className="fas fa-code" />
            <h3>Core Languages</h3>
            <p>JavaScript • TypeScript</p>
            <p>HTML • CSS</p>
            <p>Java • C++ • C#</p>
          </div>
          <div className="experience-card">
            <i className="fas fa-layer-group" />
            <h3>Frameworks & Tools</h3>
            <p>React • Aurelia • Node.js</p>
            <p>ElasticCo • Docker</p>
          </div>
          <div className="experience-card">
            <i className="fab fa-aws" />
            <h3>AWS Cloud Services</h3>
            <p>DynamoDB • Lambda • API Gateway</p>
            <p>ECS • ECR • EC2 • S3</p>
            <p>SQS • Secrets Manager</p>
            <p>CloudWatch • Cloud Insights</p>
          </div>
          <div className="experience-card">
            <i className="fas fa-users-cog" />
            <h3>Professional Skills</h3>
            <p>Team Leadership</p>
            <p>Employee Training</p>
            <p>Partner Communication</p>
            <p>Project Management</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;

import React from 'react';
import ResumeDownload from './ResumeDownload';

export interface SkillsProps {}

const Skills: React.FC<SkillsProps> = () => {
    return (
        <div className="site-page-content">
            <h1>Skills</h1>
            <h3>Technical</h3>
            <br />
            <ResumeDownload altText="Download my CV" />
            <br />
            <div className="text-block">
                <h2>Programming Languages</h2>
                <ul>
                    <li>
                        JavaScript, TypeScript, Java, C#, C/C++, Python, SQL
                    </li>
                </ul>
                <br />
                <h2>Front-end</h2>
                <ul>
                    <li>
                        HTML5, CSS3, React.js, Next.js, Angular, Tailwind CSS
                    </li>
                </ul>
                <br />
                <h2>Back-end</h2>
                <ul>
                    <li>
                        Node.js, NestJS, Express.js, Spring Boot, .NET Core,
                        libGDX
                    </li>
                </ul>
                <br />
                <h2>Databases &amp; ORMs</h2>
                <ul>
                    <li>PostgreSQL, Redis, MySQL, MongoDB, Prisma</li>
                </ul>
                <br />
                <h2>Tools</h2>
                <ul>
                    <li>Git, GitHub, Docker, LaTeX</li>
                </ul>
            </div>
            <div className="text-block">
                <h2>Relevant Coursework</h2>
                <ul>
                    <li>
                        Data Structures & Algorithms, Object-Oriented
                        Programming, Database, Computer Architecture, Intro to
                        Artificial Intelligence, Software Engineering, Computer
                        Network, Operating System
                    </li>
                </ul>
            </div>
            <div className="text-block">
                <h2>Languages</h2>
                <ul>
                    <li>Japanese — JLPT N3 (Intermediate)</li>
                    <li>English — Full professional proficiency</li>
                    <li>Vietnamese — Native or bilingual proficiency</li>
                </ul>
            </div>
        </div>
    );
};

export default Skills;

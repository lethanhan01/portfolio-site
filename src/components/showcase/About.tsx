import React from 'react';
import { Link } from 'react-router-dom';
import ResumeDownload from './ResumeDownload';

export interface AboutProps {}

const About: React.FC<AboutProps> = (props) => {
    return (
        // add on resize listener
        <div className="site-page-content">
            {/* <img src={me} style={styles.topImage} alt="" /> */}
            <h1 style={{ marginLeft: -16 }}>Welcome</h1>
            <h3>I'm Le Thanh An</h3>
            <br />
            <div className="text-block">
                <p>
                    HEDSPI student at Hanoi University of Science and Technology
                    (HUST, expected 2027) with a strong foundation in computer
                    science and practical software engineering internship
                    experience across full-stack and backend systems. Proficient
                    in React, Next.js, Angular, Node.js/NestJS, Spring Boot,
                    .NET Core, RESTful APIs, PostgreSQL, Redis, and Docker.
                    Always excited to build reliable software and open to new
                    Software Engineering opportunities and collaborations.
                </p>
                <br />
                <p>
                    Thank you for taking the time to check out my portfolio. If
                    you have any questions or opportunities, feel free to reach
                    out via the <Link to="/contact">contact page</Link>.
                </p>
            </div>
            <ResumeDownload />
            <div className="text-block">
                <h3>Education</h3>
                <br />
                <p>
                    <b>Hanoi University of Science and Technology (HUST)</b> —
                    Hanoi, Vietnam
                    <br />
                    (Sept. 2023 – Sept. 2027)
                    <br />
                    Bachelor of Vietnam-Japan Information Technology Program
                    (HEDSPI)
                    <br />
                    CPA: 3.25/4.0
                </p>
                <br />
                <p>
                    <b>Bac Ninh Specialized High School</b> — Bac Ninh, Vietnam
                    <br />
                    (Sept. 2020 – May 2023)
                    <br />
                    Specialized in Mathematics
                </p>
            </div>
        </div>
    );
};

export default About;

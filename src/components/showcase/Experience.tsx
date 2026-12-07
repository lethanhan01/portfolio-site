import React from 'react';
import ResumeDownload from './ResumeDownload';

export interface ExperienceProps {}

const Experience: React.FC<ExperienceProps> = () => {
    return (
        <div className="site-page-content">
            <h1>Experience</h1>
            <h3>Professional</h3>
            <br />
            <ResumeDownload altText="Looking for my full CV?" />
            <br />
            <div className="text-block">
                <h2>Swantech</h2>
                <p>
                    <b>Software Engineer Intern</b> | Hanoi, Vietnam |{' '}
                    <b>Jul. 2026 – Present</b>
                </p>
                <ul>
                    <li>
                        Engineered scalable RESTful APIs for an enterprise Room
                        Booking module within a <b>.NET Core</b> microservices
                        architecture, applying the Repository Pattern, DTOs, and
                        Dependency Injection to maintain loosely coupled
                        inter-service communication.
                    </li>
                    <li>
                        Implemented stateless JWT authentication with granular
                        Role-Based Access Control (RBAC) and built reactive
                        scheduling interfaces using <b>Angular</b>,{' '}
                        <b>TypeScript</b>, and <b>RxJS</b> — eliminating booking
                        conflicts for 200+ internal users.
                    </li>
                </ul>
            </div>
            <div className="text-block">
                <h2>Sun* Vietnam</h2>
                <p>
                    <b>Full Stack Engineer Intern</b> | Hanoi, Vietnam |{' '}
                    <b>Jul. 2026 – Aug. 2026</b>
                </p>
                <ul>
                    <li>
                        Developed backend services in <b>Java</b> and{' '}
                        <b>Spring Boot</b> for a Movie Ticket Booking platform,
                        implementing transactional seat-locking logic (
                        <code>@Transactional</code> and concurrency control) to
                        prevent race conditions and double-booking during peak
                        traffic.
                    </li>
                    <li>
                        Built an interactive seat-selection matrix with a
                        real-time reservation countdown using <b>React.js</b>{' '}
                        and <b>TypeScript</b>, collaborating in an Agile/Scrum
                        team to streamline booking workflows and reduce checkout
                        latency by 25%.
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Experience;

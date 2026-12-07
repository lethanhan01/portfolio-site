import React from 'react';
import gitGithubCert from '../../assets/certificate/Git-Github.png';
import htmlCssJsCert from '../../assets/certificate/HTML, CSS & Javascript.png';
import javaBasicCert from '../../assets/certificate/Java cơ bản.png';
import javaAdvancedCert from '../../assets/certificate/Java-Advanced.png';
import jsBasicCert from '../../assets/certificate/JavaScript cơ bản.png';
import jsCert from '../../assets/certificate/js.jpg';
import javaOopCert from '../../assets/certificate/Lập trình hướng đối tượng trong java.png';
import reactFeCert from '../../assets/certificate/react-fe.png';
import reactCert from '../../assets/certificate/react.jpg';
import softwareEngCert from '../../assets/certificate/Software Engineering.png';
import uiUxCert from '../../assets/certificate/UI-UX.png';
import cloudComputingCert from '../../assets/certificate/cloud_computing.png';

export interface CertificationsProps {}

const CERTIFICATES = [
    {
        title: 'Git & GitHub',
        src: gitGithubCert,
    },
    {
        title: 'HTML, CSS & JavaScript',
        src: htmlCssJsCert,
    },
    {
        title: 'Java cơ bản',
        src: javaBasicCert,
    },
    {
        title: 'Java Advanced',
        src: javaAdvancedCert,
    },
    {
        title: 'JavaScript cơ bản',
        src: jsBasicCert,
    },
    {
        title: 'JavaScript',
        src: jsCert,
    },
    {
        title: 'Lập trình hướng đối tượng trong Java',
        src: javaOopCert,
    },
    {
        title: 'React Front-end',
        src: reactFeCert,
    },
    {
        title: 'React',
        src: reactCert,
    },
    {
        title: 'Software Engineering',
        src: softwareEngCert,
    },
    {
        title: 'UI/UX',
        src: uiUxCert,
    },
    {
        title: 'Cloud Computing',
        src: cloudComputingCert,
    },
];

const Certifications: React.FC<CertificationsProps> = () => {
    return (
        <div className="site-page-content">
            <h1>Certificates</h1>
            <br />
            {CERTIFICATES.map((certificate) => (
                <div className="text-block" key={certificate.title}>
                    <div className="captioned-image" style={styles.captioned}>
                        <img
                            src={certificate.src}
                            alt={certificate.title}
                            style={styles.image}
                        />
                        <p>{certificate.title}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

const styles: StyleSheetCSS = {
    captioned: {
        maxWidth: 520,
        marginLeft: 'auto',
        marginRight: 'auto',
    },
    image: {
        width: '100%',
        maxWidth: 520,
        height: 'auto',
    },
};

export default Certifications;

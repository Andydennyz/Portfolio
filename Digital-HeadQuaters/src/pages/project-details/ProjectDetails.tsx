import { useParams } from 'react-router-dom';

function ProjectDetails() {
    const { slug } = useParams();

    return (
        <section>
        <h1>Project details</h1>
        <p>Project Identifier: {slug}</p>
        </section>
    );
};

export default ProjectDetails;
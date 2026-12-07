import { useParams } from 'react-router-dom';

function  SoftwareDetails() {
    const {slug} = useParams();

    return (
        <section>
            <h1>Software details</h1>
            <p>Application Identifier: {slug}</p>
        </section>
    );
};

export default SoftwareDetails;
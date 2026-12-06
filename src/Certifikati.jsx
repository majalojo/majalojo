import { Card, Badge} from "react-bootstrap";

const Certifikati = () => {

    const storage = import.meta.env.VITE_OBJECTSTORAGE;
    const portfolioArray = [
        { id: 1, naziv: "Introduction to Databases", slika: `${storage}/IntroToDatabases.jpeg`, link:"https://www.bunjogrupacija.ba/", publishedBy:"Meta on Coursera", godina: 2024, width:"80%"},
        { id: 2, naziv: "Introduction to Front End", slika: `${storage}/IntroFrontEnd.jpeg`, link:"https://apps.apple.com/us/app/bunjo/id6748915261", publishedBy:"Meta on Coursera", godina: 2024, width:"100%"  },
        { id: 3, naziv: "Programming with JavaScript", slika: `${storage}/JavaScript.jpeg`, link:"https://apps.apple.com/us/app/bunjo/id6748915261", publishedBy:"Meta on Coursera", godina: 2024, width:"100%" }

    ];

    return (
        <>
            <div className="mb-5" style={{padding:"1.5rem"}}>
                <h1 style={{fontWeight:"lighter", fontSize:"30px"}}>Certifikati</h1>
            </div>
            <div className="divPortfolio">
                {
                    portfolioArray.map((p) =>
                            <Card key={p.id} style={{ width: "100%" }}>
                                <Card.Img variant="top" src={p.slika} fluid className="img-fluid imgPorfolio d-flex justify-content-center" style={{ width: `${p.width}` }}/>
                                <Card.Body>
                                    <Card.Title>{p.naziv}</Card.Title>
                                        <Badge className="mx-1" bg="secondary" >{p.publishedBy}</Badge>
                                        <Badge className="mx-1" bg="secondary" >{p.godina}</Badge>
                                </Card.Body>
                            </Card>
                    )
                }
            </div>

        </>
    )

}
export default Certifikati;
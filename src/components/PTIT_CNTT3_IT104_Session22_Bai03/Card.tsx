import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function BasicExample() {
  const Cart = [
    {
      id: 1,
      name: "Card 1",
      price: 100,
      image: "https://picsum.photos/200/300",
    },
    {
      id: 2,
      name: "Card 2",
      price: 200,
      image: "https://picsum.photos/200/300",
    },
  ];

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {Cart.map((item) => (
        <Card style={{ width: "18rem" }} key={item.id}>
          <Card.Img variant="top" src={item.image} />
          <Card.Body>
            <Card.Title>{item.name}</Card.Title>
            <Card.Text>Giá: {item.price} VND</Card.Text>
            <Button variant="primary">Xem chi tiet</Button>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}

export default BasicExample;

interface Service {
id: number;
name: string;
}


const services: Service[] = [
{ id: 1, name: "Fast Delivery" },
{ id: 2, name: "Secure Payments" },
{ id: 3, name: "24/7 Support" },
];


const Services: React.FC = () => {
return (
<div className="page">
<h1>Our Services</h1>
<ul>
{services.map((service) => (
<li key={service.id}>{service.name}</li>
))}
</ul>
<img src="https://knnindia.co.in/uploads/newsfiles/EKART-LOGISTICS-4-7-2023.jpg"height={500} width={600} alt="Services" />
</div>
);
};


export default Services;
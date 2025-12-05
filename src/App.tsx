import React from "react";
import "./App.css";

type TravelCard = {
  title: string;
  location: string;
  maps: string;
  img: string;
  date: string;
  description: string;
};

const cards: TravelCard[] = [
  {
    title: "Mount Fuji",
    location: "Japan",
    maps: "https://www.google.com/maps?q=mount+fuji",
    img: "/photo1.jpg",
    date: "12 Jan, 2021 - 24 Jan, 2021",
    description:
      "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters. Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.",
  },
  {
    title: "Sydney Opera House",
    location: "Australia",
    maps: "https://www.google.com/maps?q=sydney+opera+house",
    img: "/photo2.jpg",
    date: "27 May, 2021 - 8 Jun, 2021",
    description:
      "The Sydney Opera House is the multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century’s most famous and distinctive building",
  },
  {
    title: "Geirangerfjord",
    location: "Norway",
    maps: "https://www.google.com/maps?q=Geirangerfjord",
    img: "/photo3.jpg",
    date: "01 Oct, 2021 - 18 Nov, 2021",
    description:
      "The Geiranger Fjord is located in the Sunnmøre region of Møre og Romsdal county, Norway. It is one of the most beautiful fjords in the world.",
  },
];

const Card: React.FC<{ card: TravelCard }> = ({ card }) => (
  <div className="card">
    <img className="card-img" src={card.img} alt={card.title} />

    <div className="card-info">
      <div className="location-row">
        <i className="fa-solid fa-location-dot pin"></i>
        <span className="location-text">{card.location.toUpperCase()}</span>
        <a href={card.maps} target="_blank" rel="noreferrer" className="maps-link">
          View on Google Maps
        </a>
      </div>

      <h2 className="title">{card.title}</h2>
      <p className="date">{card.date}</p>
      <p className="description">{card.description}</p>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="wrapper">
      <header className="header">
        <i className="fa-solid fa-globe"></i> my travel journal.
      </header>

      {cards.map((c) => (
        <Card key={c.title} card={c} />
      ))}
    </div>
  );
}

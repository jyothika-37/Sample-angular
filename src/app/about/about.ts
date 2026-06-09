import { Component } from '@angular/core';
import { Card } from "../card/card";

@Component({
  selector: 'app-about',
  imports: [Card],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
cardData: any[] = [
  {
    id: 1,
    title: "Mission",
    description: "Our mission is to provide high-quality products and services that meet the needs of our customers.",
    image: "https://img.freepik.com/premium-vector/mission-vision-values-concept_764664-371.jpg?w=2000"
  },
  {
    id: 2,
    title: "Vision",
    description: "Our vision is to be the leading company in our industry, known for innovation and excellence.",
    image: "https://img.freepik.com/premium-vector/mission-vision-values-concept_764664-371.jpg?w=2000"
  },
  {
    id: 3,
    title: "Values",
    description: "Our values include integrity, innovation, and customer satisfaction.",
    image: "https://img.freepik.com/premium-vector/mission-vision-values-concept_764664-371.jpg?w=2000"
  },
  
]
}

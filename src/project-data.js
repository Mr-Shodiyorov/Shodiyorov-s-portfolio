import project1 from "../src/assets/project-1.png";
import project2 from "../src/assets/project-2.png";
import project3 from "../src/assets/project-3.png";
const projects = [
  {
    id: 1,
    title: "Positivus copy version",
    shortDesc: "This is copied version of positivus site",
    fullDesc:
      "This project is a fully responsive copy of the Positivus agency website built using only HTML and CSS. The main goal of this project was to practice creating a clean and modern layout without using any frameworks or libraries. It focuses on mobile-first design, responsive grid and flexbox layouts.",
    image: project1,
    tech: ["HTML", "CSS", "Netlify"],
    liveLink: "https://better-positive-project.netlify.app",
  },
  {
    id: 2,
    title: "AirBnb",
    shortDesc: "A responsive clone of the Airbnb website",
    fullDesc:
      "This project is a fully responsive clone of the Airbnb website created using HTML, CSS, and JavaScript. It includes interactive features such as a functional navigation menu, image sliders, and dynamic UI elements that enhance the user experience.",
    image: project2,
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    liveLink: "https://notbairbn.netlify.app",
  },
  {
    id: 3,
    title: "ShopCo",
    shortDesc: "The project of site ShopCo with real back-end",
    fullDesc:
      "ShopCo is a full-stack E-commerce platform designed to provide a seamless, high-performance shopping experience. Unlike static templates, this project features a robust custom backend that handles real-time data persistence, user authentication, and complex business logic.",
    image: project3,
    tech: ["React", "Tailwind CSS", "Netlify"],
    liveLink: "https://shop-co-clothes.netlify.app/",
  },
];
export default projects;

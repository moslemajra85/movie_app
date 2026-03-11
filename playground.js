import Course from "./models/course.js";
import ConnectDB from "./config/database.js";

ConnectDB();
async function createCourse(title, description, price, rating) {
  try {
    const course = new Course({
      title,
      description,
      price,
      rating,
    });

    const result = await course.save();

    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

const courses = [
  {
    title: "Node.js for Beginners",
    description: "Learn the basics of Node.js",
    price: 29.99,
    rating: 4.5,
  },
  {
    title: "Advanced JavaScript",
    description: "Deep dive into JavaScript concepts",
    price: 49.99,
    rating: 4.8,
  },
  {
    title: "MongoDB Masterclass",
    description: "Master MongoDB from scratch",
    price: 39.99,
    rating: 4.6,
  },
  {
    title: "React Fundamentals",
    description: "Build modern UIs with React",
    price: 44.99,
    rating: 4.7,
  },
  {
    title: "Python for Data Science",
    description: "Analyze data with Python and Pandas",
    price: 34.99,
    rating: 4.9,
  },
  {
    title: "CSS & Tailwind",
    description: "Master modern CSS and Tailwind framework",
    price: 19.99,
    rating: 4.3,
  },
  {
    title: "Express.js API Development",
    description: "Build RESTful APIs with Express",
    price: 24.99,
    rating: 4.6,
  },
  {
    title: "TypeScript Essentials",
    description: "Add type safety to your JavaScript projects",
    price: 29.99,
    rating: 4.5,
  },
  {
    title: "Docker & Kubernetes",
    description: "Containerize and orchestrate your apps",
    price: 54.99,
    rating: 4.8,
  },
  {
    title: "GraphQL with Apollo",
    description: "Build flexible APIs using GraphQL",
    price: 39.99,
    rating: 4.4,
  },
];

for (const c of courses) {
  createCourse(c.title, c.description, c.price, c.rating);
}

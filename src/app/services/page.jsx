import Link from "next/link";
import React from "react";

export default async function ServicesPage() {

  const data = [
    {
      id: 1,
      name: "Web Development",
      description: "Modern and responsive website development service.",
      price: 5000,
      category: "Development",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYtlgUt8E9mpZmreqcvn5IGKR7NGfWCsfqyA6nKR-_vg&s=10",
    },
    {
      id: 2,
      name: "Frontend Development",
      description: "React and Next.js দিয়ে modern frontend development.",
      price: 4000,
      category: "Development",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNqoH7-TAXfzgOAWpepUpbYkPqdrFVon_ZdkY3wBqA5g&s=10",
    },
    {
      id: 3,
      name: "Backend Development",
      description: "Node.js and Express দিয়ে powerful backend development.",
      price: 6000,
      category: "Development",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStsPIQ2A8Eils9cWJb4OtVquLJZvHEjwJzI-Q07j1vNw&s=10",
    },
    {
      id: 4,
      name: "UI/UX Design",
      description: "User-friendly and attractive UI/UX design service.",
      price: 3500,
      category: "Design",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDOm3n46yG-gNE6NRjIoU-AEsbvyVpZGpjUITwY6RC0w&s=10",
    },
    {
      id: 5,
      name: "Website Maintenance",
      description: "Existing website update and maintenance service.",
      price: 2500,
      category: "Maintenance",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8GxwBKWIQq7cOOkbk5XoxGIk-LPVihaZorOi8tXDSzA&s=10",
    },
    {
      id: 6,
      name: "SEO Optimization",
      description: "Website search engine optimization service.",
      price: 3000,
      category: "Marketing",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5aYln7Q73UUhfpoxhEWqgy0YZXwElgLr3ITDCuXlIrw&s=10",
    },
    {
      id: 7,
      name: "E-commerce Website",
      description: "Complete online shopping website development.",
      price: 10000,
      category: "Development",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnUQL6GSm_bq0BatWOvcKHKsUq7H7r56E6YVd8CIHwBA&s=10",
    },
    {
      id: 8,
      name: "Landing Page",
      description: "Professional landing page for business or products.",
      price: 3000,
      category: "Design",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw93f9qhIPGCRbNGDVaq82kbUbGMa8svKebC1VuVIIaw&s=10",
    },
    {
      id: 9,
      name: "Bug Fixing",
      description: "Website errors and bugs fixing service.",
      price: 1500,
      category: "Maintenance",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0kgkhNGmFeaAwXSoVInJ7qKDKeebTmTsExuhFp9Ishg&s=10",
    },
    {
      id: 10,
      name: "Website Redesign",
      description: "Old website redesign and modern UI improvement.",
      price: 4500,
      category: "Design",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDACXbqdlNhRlINeGfeZ7URyhmjRoqDFag7K50G0hb-Q&s=10",
    },
  ];

  return (
    <div className="flex flex-col">
      <h1 className="text-2xl text-center my-2 font-bold">Services Page</h1>

      <div className="flex flex-wrap items-center justify-center gap-6">
        {data.map((service) => {
          return (
            <Link href={`services/${service.id}`} key={service.id}>
              <div className="w-[300px]  bg-white hover:bg-blue-500 hover:text-white duration-400 border p-4 rounded-xl">
                <img className="mb-1 h-[150px] object-cover"  height={200} width={300} src={service.image} alt={service.name} />
                <h1 className="text-center font-semibold   ">{service.name}</h1>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  );
}

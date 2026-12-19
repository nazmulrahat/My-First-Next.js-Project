

export const instant = false;
import Link from 'next/link';
import React from 'react'
import AddToCart from '../components/AddToCart';

export default async function ServicesDetailsPage({params}) {
    const {id} = await params
    
const data = [
  {
    id: 1,
    name: "Web Development",
    description:
      "We provide modern, responsive, and user-friendly website development services for businesses, portfolios, and personal websites. Our websites are designed to work smoothly on desktop, tablet, and mobile devices with clean and maintainable code.",
    price: 5000,
    category: "Development",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYtlgUt8E9mpZmreqcvn5IGKR7NGfWCsfqyA6nKR-_vg&s=10",
  },
  {
    id: 2,
    name: "Frontend Development",
    description:
      "We create modern and interactive frontend websites using React and Next.js. The service focuses on clean UI, responsive layouts, reusable components, smooth user experience, and well-structured frontend code that is easy to maintain and update.",
    price: 4000,
    category: "Development",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNqoH7-TAXfzgOAWpepUpbYkPqdrFVon_ZdkY3wBqA5g&s=10",
  },
  {
    id: 3,
    name: "Backend Development",
    description:
      "We develop powerful and reliable backend systems using Node.js and Express. Our backend services include API development, database integration, server-side logic, authentication, and secure data handling to support modern web applications.",
    price: 6000,
    category: "Development",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStsPIQ2A8Eils9cWJb4OtVquLJZvHEjwJzI-Q07j1vNw&s=10",
  },
  {
    id: 4,
    name: "UI/UX Design",
    description:
      "We design attractive, clean, and user-friendly interfaces that provide a smooth experience for visitors. Our UI/UX design service focuses on simple layouts, clear navigation, visual consistency, responsive design, and creating interfaces that are easy and enjoyable to use.",
    price: 3500,
    category: "Design",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDOm3n46yG-gNE6NRjIoU-AEsbvyVpZGpjUITwY6RC0w&s=10",
  },
  {
    id: 5,
    name: "Website Maintenance",
    description:
      "We provide website maintenance services to keep existing websites updated, secure, and working properly. This service can include content updates, fixing layout problems, improving existing features, resolving minor errors, and making necessary changes to the website.",
    price: 2500,
    category: "Maintenance",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8GxwBKWIQq7cOOkbk5XoxGIk-LPVihaZorOi8tXDSzA&s=10",
  },
  {
    id: 6,
    name: "SEO Optimization",
    description:
      "Our SEO optimization service helps improve website visibility in search engines. We focus on website structure, page content, keywords, headings, metadata, and other important factors that can help search engines better understand and index your website.",
    price: 3000,
    category: "Marketing",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5aYln7Q73UUhfpoxhEWqgy0YZXwElgLr3ITDCuXlIrw&s=10",
  },
  {
    id: 7,
    name: "E-commerce Website",
    description:
      "We develop complete and responsive e-commerce websites for businesses that want to sell products online. The service can include product listings, categories, shopping features, responsive design, user-friendly navigation, and a structured system for managing an online store.",
    price: 10000,
    category: "Development",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnUQL6GSm_bq0BatWOvcKHKsUq7H7r56E6YVd8CIHwBA&s=10",
  },
  {
    id: 8,
    name: "Landing Page",
    description:
      "We create professional and responsive landing pages for businesses, products, services, and marketing campaigns. The design focuses on clear content, attractive sections, strong visual presentation, simple navigation, and a layout that works well across different screen sizes.",
    price: 3000,
    category: "Design",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw93f9qhIPGCRbNGDVaq82kbUbGMa8svKebC1VuVIIaw&s=10",
  },
  {
    id: 9,
    name: "Bug Fixing",
    description:
      "We help identify and fix common website errors, bugs, and unexpected issues. This service can include fixing broken layouts, JavaScript errors, functionality problems, responsive issues, and other technical problems that affect the performance or usability of a website.",
    price: 1500,
    category: "Maintenance",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0kgkhNGmFeaAwXSoVInJ7qKDKeebTmTsExuhFp9Ishg&s=10",
  },
  {
    id: 10,
    name: "Website Redesign",
    description:
      "We redesign old and outdated websites with a modern, clean, and responsive interface. The service focuses on improving the overall visual design, layout, navigation, usability, mobile responsiveness, and user experience while keeping the website professional and easy to use.",
    price: 4500,
    category: "Design",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDACXbqdlNhRlINeGfeZ7URyhmjRoqDFag7K50G0hb-Q&s=10",
  },
];
const singleServices = data.find((d)=> d.id == id)



  return (
    <div className='flex items-center items-center px-20 justify-center flex-col gap-3 my-10'>
<img  alt={singleServices.name}
  src={singleServices.image} />
        <h1 className='text-3xl font-bold'>{singleServices.name}</h1>

<div className='flex justify-around gap-10'>
    <p className='text-lg font-semibold'>Category: {singleServices.category}</p>
    <p className='text-lg font-semibold'>Price: {singleServices.price} Tk</p>
</div>
<p className='w-2xl'>{singleServices.description}</p>

<div className='flex justify-around items-center gap-4'>
<AddToCart data={singleServices}></AddToCart>
  <Link href="/services">
<button type='button' className='bg-blue-500 text-white px-5 rounded cursor-pointer hover:bg-blue-600 duration-200 py-1'>Back</button></Link>


</div>


 
    </div>
  )
}

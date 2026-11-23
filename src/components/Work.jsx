import { project1, project2, project3, project4, project5, project6 } from "../assets/images";
import ProjectCard from "./ProjectCard";
import SpinningBadge from "./SpinningBadge"

const works = [
  {
    imgUrl: project1,
    title: 'Full stack music app',
    tags: ['API', 'MVC', 'Development'],
    projectLink: 'https://musify-5al0.onrender.com/'
  },
  {
    imgUrl: project2,
    title: 'Nike shopping website',
    tags: ['API', 'SPA'],
    projectLink: 'https://pixstock-official.vercel.app/'
  },
  {
    imgUrl: project3,
    title: 'Little Taco Shop',
    tags: ['Development', 'API'],
    projectLink: ''
  },
  {
    imgUrl: project4,
    title: 'Charity Donation',
    tags: ['Web-design', 'Development'],
    projectLink: 'https://dainty-griffin-ef7b1f.netlify.app/'
  },
  {
    imgUrl: project5,
    title: 'eCommerce website',
    tags: ['eCommerce', 'Development'],
    projectLink: 'https://github.com/codewithsadee/anon-ecommerce-website'
  },
  {
    imgUrl: project6,
    title: 'Amazon website',
    tags: ['Web-design', 'Development'],
    projectLink: 'https://github.com/codewithsadee/vcard-personal-portfolio'
  },
];

const Work = () => {
  return (
    <section
     id="work"
     className="section"
    >
      <div className="container">
        <h2 className="headline-2 mb-8 reveal-up">
          My portfolio highlights
        </h2>

        <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
          {works.map(({ imgUrl, title, tags, projectLink}, key) => (
            <ProjectCard
             key={key} 
             imgUrl={imgUrl}
             title={title}
             tags={tags}
             projectLink={projectLink}
             classes="reveal-up"
            />
          ))}

        </div>
      </div>

    </section>
  )
}

export default Work
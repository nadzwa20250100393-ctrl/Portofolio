const projects = [
  {
    title:"Portfolio Website",
    image:"/project1.jpg"
  },
  {
    title:"Coffee Landing Page",
    image:"/project2.jpg"
  },
  {
    title:"Dashboard UI",
    image:"/project3.jpg"
  }
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="title">Projects</h2>

        <div
          style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
            gap:"30px"
          }}
        >
          {projects.map((project,index)=>(
            <div
              key={index}
              style={{
                background:"white",
                padding:"20px",
                borderRadius:"20px",
                boxShadow:"0 5px 15px rgba(0,0,0,0.1)"
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width:"100%",
                  borderRadius:"15px",
                  marginBottom:"15px"
                }}
              />

              <h3>{project.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
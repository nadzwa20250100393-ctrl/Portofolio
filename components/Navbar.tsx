export default function Navbar() {
  return (
    <nav
      style={{
        background:"#fff8f0",
        padding:"20px 0",
        position:"sticky",
        top:"0",
        zIndex:"1000",
        boxShadow:"0 2px 10px rgba(0,0,0,0.05)"
      }}
    >
      <div
        className="container"
        style={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center"
        }}
      >
        <h2>Portfolio</h2>

        <ul
          style={{
            display:"flex",
            gap:"20px",
            listStyle:"none"
          }}
        >
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}
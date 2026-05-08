export default function Hero() {
  return (
    <section id="home">
      <div
        className="container"
        style={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center",
          flexWrap:"wrap",
          gap:"40px"
        }}
      >
        <div>
          <h1
            style={{
              fontSize:"60px",
              marginBottom:"20px"
            }}
          >
            Hello, <br />
            I'm Developer
          </h1>

          <p
            style={{
              maxWidth:"500px",
              lineHeight:"1.8"
            }}
          >
            Saya seorang frontend developer yang membuat
            website modern menggunakan Next.js.
          </p>

          <a href="#projects" className="btn">
            View Projects
          </a>
        </div>

        <img
          src="/profile.jpg"
          alt="profile"
          style={{
            width:"350px",
            borderRadius:"20px"
          }}
        />
      </div>
    </section>
  )
}
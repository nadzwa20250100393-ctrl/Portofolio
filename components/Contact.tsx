export default function Contact() {
  return (
    <section id="contact">
      <div
        className="container"
        style={{
          textAlign:"center"
        }}
      >
        <h2 className="title">Contact Me</h2>

        <p>Email: your@email.com</p>

        <a href="mailto:your@email.com" className="btn">
          Send Email
        </a>
      </div>
    </section>
  )
}
export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-form-wrap">
        <h2>Letâ€™s Get In Touch</h2>
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <label>Your Name<input name="name" placeholder="Your Name" required /></label>
          <label>Your Email ID<input name="email" type="email" placeholder="Your Email ID" required /></label>
          <label>Your Number<input name="phone" type="tel" placeholder="Your Number" /></label>
          <label>Select Entity instead<select name="entity" defaultValue=""><option value="" disabled>Select Entity instead</option><option>Individual</option><option>Proprietorship</option><option>Partnership</option><option>Private Limited Company</option><option>Other</option></select></label>
          <label>Type Your Message<textarea name="message" placeholder="Type Your Message.." rows={4} /></label>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  )
}


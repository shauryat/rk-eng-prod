import { useState } from "react";

function ContactFormSection({
  title = "Send us a message",
  mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.051518136327!2d77.25070387544033!3d28.547321475721806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce1f0e1a214d9%3A0x7d34e19e19cfb2a9!2sShakuntala%20Building%2C%20Nehru%20Place%2C%20New%20Delhi%2C%20Delhi%20110019!5e0!3m2!1sen!2sin!4v1730476800000!5m2!1sen!2sin",
}) {
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("Sending...");

    try {
      await fetch(
        "https://docs.google.com/forms/d/e/1FAIpQLScC8B5tboPwbKNjsfGFCjj2gty4Kyz7Q88y8-pZOZcnbk7Urg/formResponse",
        {
          method: "POST",
          mode: "no-cors",
          body: new FormData(event.target),
        },
      );

      setStatus("Message sent successfully!");
      event.target.reset();
    } catch {
      setStatus("Something went wrong. Try again.");
    }
  };

  return (
    <div className="section-full content-inner bg-white contact-style-1">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 m-b30">
            <div className="p-a30 bg-gray clearfix radius-sm">
              <h3>{title}</h3>
              <form className="dzForm" onSubmit={handleSubmit}>
                <input type="hidden" value="Contact" name="dzToDo" />
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <div className="input-group">
                        <input
                          name="entry.2054640243"
                          type="text"
                          required
                          className="form-control"
                          placeholder="Your Name"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <div className="input-group">
                        <input
                          name="entry.708203059"
                          type="email"
                          className="form-control"
                          required
                          placeholder="Your Email Id"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <div className="input-group">
                        <input
                          name="entry.1886587000"
                          type="number"
                          required
                          className="form-control"
                          placeholder="Phone"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <div className="input-group">
                        <input
                          name="entry.775484981"
                          type="text"
                          required
                          className="form-control"
                          placeholder="Subject"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="form-group">
                      <div className="input-group">
                        <textarea
                          name="entry.696467857"
                          rows="4"
                          className="form-control"
                          required
                          placeholder="Your Message..."
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <button
                      name="submit"
                      type="submit"
                      value="Submit"
                      className="site-button"
                    >
                      <span>Submit</span>
                    </button>
                  </div>

                  {status && (
                    <div className="col-md-12 mt-3">
                      <p>{status}</p>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="col-lg-6 m-b30 d-flex">
            <iframe
              src={mapUrl}
              title="map"
              className="align-self-stretch radius-sm"
              style={{ border: "0", width: "100%", minHeight: "100%" }}
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactFormSection;

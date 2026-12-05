import { limits, type ContactFormRequestData } from "@/lib/contact";
import { useRef, useState } from "react";
import { PUBLIC_CAPTCHA_KEY } from "astro:env/client";
import Turnstile, { type BoundTurnstileObject } from "react-turnstile";
import Button from "../Button";
import { MailIcon, DiscordIcon, LoaderIcon, SendIcon } from "../Icons";
import { ToastProvider, useToasts } from "../Toast";

export default function ContactForm() {
  return (
    <ToastProvider>
      <ContactSection />
    </ToastProvider>
  );
}

function ContactSection() {
  const siteKey = PUBLIC_CAPTCHA_KEY;
  const { showToast } = useToasts();

  const [subject, setSubject] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState("");

  const [sendAttempted, setSendAttempted] = useState(false);
  const [sending, setSending] = useState(false);

  const turnstile = useRef<BoundTurnstileObject | null>(null);

  async function sendMessage() {
    setSendAttempted(true);

    if (sending || !validateFields()) {
      return;
    }

    setSending(true);
    const body: ContactFormRequestData = {
      name,
      subject,
      email,
      message,
      token,
    };
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const status = response.status;
    if (status === 200) {
      showToast({
        variant: "success",
        text: "Your message has been sent directly to my phone. I will read it as soon as possible. Expect an answer within 24 hours via E-Mail.",
        duration: 7 * 1000,
      });
      resetForm();
    } else {
      if (status === 400) {
        showToast({ variant: "error", text: "Error processing your contact request. Please check your input." });
      } else if (status === 500) {
        showToast({ variant: "error", text: "Error processing your contact request. There was an internal server error while sending your message. Please use another contact option." });
      } else if (status === 429) {
        showToast({ variant: "error", text: "You are sending too many messages. Please try again one hour later." });
      } else {
        showToast({ variant: "error", text: "Error processing your contact request. Please use another contact option." });
      }
      const responseBody: unknown = await response.json().catch(() => null);
      console.error(`Got status code ${status} with body:`, responseBody);
    }
    setSending(false);
  }

  function resetForm() {
    setSubject("");
    setEmail("");
    setName("");
    setMessage("");
    setToken("");
    setSendAttempted(false);
    turnstile.current?.reset();
  }

  function validateFields() {
    return Boolean(subject && isValidEmail(email) && name && message && token);
  }

  function isValidEmail(email: string) {
    const regex = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/;
    return regex.test(String(email).toLowerCase());
  }

  return (
    <section className="padding-section" id="contact">
      <div className="container">
        <div className="row">
          <div className="column-min">
            <h2 className="section-heading">Contact Me</h2>
          </div>
        </div>
        <div className="row row-reversed nowrap">
          <div className="column-min row-on-smaller-screens">
            <div className="contact-option">
              <MailIcon />
              <div>
                <span className="bold">leon(at)heuer.ovh</span>
                <span className="light">Send me an email</span>
              </div>
            </div>
            <div className="contact-option">
              <DiscordIcon />
              <div>
                <span className="bold">@haku2</span>
                <span className="light">Add me on discord</span>
              </div>
            </div>
          </div>
          <form
            className="column-min contact-form"
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage();
            }}
            noValidate
          >
            <div className="input-wrapper">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                maxLength={limits.subject}
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                className={!subject && sendAttempted ? "empty-input" : ""}
              />
              <span>
                {subject.length}/{limits.subject}
              </span>
            </div>

            <div className="input-wrapper half-input">
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Your email address"
                maxLength={limits.email}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={
                  !isValidEmail(email) && sendAttempted ? "empty-input" : ""
                }
              />
              <span>
                {email.length}/{limits.email}
              </span>
            </div>

            <div className="input-wrapper half-input">
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                maxLength={limits.name}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={!name && sendAttempted ? "empty-input" : ""}
              />
              <span>
                {name.length}/{limits.name}
              </span>
            </div>

            <div className="input-wrapper">
              <textarea
                name="message"
                placeholder="Enter message"
                maxLength={limits.message}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className={!message && sendAttempted ? "empty-input" : ""}
              ></textarea>
              <span>
                {message.length}/{limits.message}
              </span>
            </div>

            <div className="captcha-wrapper">
              {siteKey && (
                <Turnstile
                  sitekey={siteKey}
                  onLoad={(_widgetId, boundTurnstile) => {
                    turnstile.current = boundTurnstile;
                  }}
                  onSuccess={setToken}
                  onExpire={() => setToken("")}
                  theme="dark"
                />
              )}
              <span
                className={`error-message ${
                  token || !sendAttempted ? "hidden" : ""
                }`}
              >
                You have to complete the captcha.
              </span>
              <span
                className={`error-message ${
                  (email && name && subject && message) || !sendAttempted
                    ? "hidden"
                    : ""
                }`}
              >
                Please fill in all fields.
              </span>
              <span
                className={`error-message ${
                  isValidEmail(email) || !sendAttempted ? "hidden" : ""
                }`}
              >
                Please enter a valid E-Mail address.
              </span>
            </div>
            <div className="button-container">
              <Button primary>
                {sending ? <LoaderIcon /> : <SendIcon />} Send message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export const MessageForm = () => {
  return (
    <section className="form-card" aria-labelledby="send-message-title">
      <h2 id="send-message-title" className="text-3xl font-semibold tracking-wide text-olive-500">
        Send Message
      </h2>
      <form className="mt-5 space-y-3">
        <label className="form-field">
          <span>Full Name</span>
          <input type="text" name="name" autoComplete="name" />
        </label>
        <label className="form-field">
          <span>Email</span>
          <input type="email" name="email" autoComplete="email" />
        </label>
        <label className="form-field">
          <span>Type Your Message</span>
          <textarea name="message" rows={4} />
        </label>
        <button type="button" className="send-btn">
          Send
        </button>
      </form>
    </section>
  );
};

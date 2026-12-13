import { FiSend } from "react-icons/fi";
import { useState } from "react";

async function sendMessage(name, email, message) {
  const url = "http://localhost:8000/contact";
  const normalizedName = name.trim();
  const nameParts = normalizedName ? normalizedName.split(/\s+/) : [];
  const firstName = nameParts[0] || "";
  const lastName = nameParts.slice(1).join(" ") || "";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        message,
      }),
    });
    if (!response.ok) {
      throw new Error(`Internal Server Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("Message sent successfully:", data);
    return data;
  } catch (error) {
    console.error("Error sending message:", error);
    throw error;
  }
}

export default function ContactCard({ themeColor = "#0ea5e9" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSending) return;

    setIsSent(false);
    setSubmitError("");

    const nextErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim()) nextErrors.message = "Please enter a message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSending(true);

    try {
      await sendMessage(name.trim(), email.trim(), message.trim());
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
      setIsSent(true);
    } catch {
      setSubmitError("We could not send your message. Please try again.");
      setIsSent(false);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="flex h-full min-w-0 flex-col p-4 sm:p-6">
      <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
        Let's start working together!
      </h2>

      <p className="mt-4 text-zinc-400 max-w-xl text-sm">
        Got a question about coding, career paths, projects, or just want to
        talk cricket, football or favorite playlists? I'm here for it.
      </p>

      <form
        className="mt-6 flex flex-col flex-1"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setIsSent(false);
            }}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="
              h-10
              min-w-0
              rounded-[4.5px]
              border
              border-zinc-700
              bg-zinc-950
              px-3
              text-sm
              text-white
              placeholder:text-zinc-500
              outline-none
              theme-border-hover
            "
            style={{
              WebkitTextFillColor: "#f4f4f5",
              WebkitBoxShadow: "0 0 0 1000px #09090B inset",
              backgroundColor: "#09090B",
              color: "#f4f4f5",
              caretColor: "#f4f4f5",
            }}
          />

          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setIsSent(false);
            }}
            placeholder="Email address"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="
              h-10
              min-w-0
              rounded-[4.5px]
              border
              border-zinc-700
              bg-zinc-950
              px-3
              text-sm
              text-white
              placeholder:text-zinc-500
              outline-none
              theme-border-hover
            "
            style={{
              WebkitTextFillColor: "#f4f4f5",
              WebkitBoxShadow: "0 0 0 1000px #09090B inset",
              backgroundColor: "#09090B",
              color: "#f4f4f5",
              caretColor: "#f4f4f5",
            }}
          />
        </div>

        {(errors.name || errors.email) && (
          <div className="mt-1 grid grid-cols-2 gap-4 text-xs text-rose-400">
            <span id="name-error">{errors.name}</span>
            <span id="email-error">{errors.email}</span>
          </div>
        )}

        <textarea
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setIsSent(false);
          }}
          maxLength={500}
          placeholder="Your thoughts..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="
            mt-4
            min-w-0
            flex-1
            resize-none
            rounded-[4.5px]
            border
            border-zinc-700
            bg-zinc-950
            p-3
            text-sm
            text-white
            placeholder:text-zinc-500
            outline-none
            theme-border-hover
        "
          style={{
            WebkitTextFillColor: "#f4f4f5",
            WebkitBoxShadow: "0 0 0 1000px #09090B inset",
            backgroundColor: "#09090B",
            color: "#f4f4f5",
            caretColor: "#f4f4f5",
          }}
        />

        <div className="mt-1 flex items-start justify-between gap-4 text-xs">
          {errors.message ? (
            <p id="message-error" className="text-rose-400">
              {errors.message}
            </p>
          ) : (
            <span />
          )}
          <p className="shrink-0 text-zinc-500">{message.length}/500</p>
        </div>

        {submitError && (
          <p className="mt-2 text-center text-xs text-rose-400">
            {submitError}
          </p>
        )}
        {isSent && (
          <p className="mt-2 text-center text-xs text-emerald-400">
            Message sent.
          </p>
        )}

        <button
          type="submit"
          disabled={isSending || isSent}
          data-sending={isSending}
          className="
            mt-4
            mx-auto
            flex
            w-44
            justify-center
            items-center
            gap-2
            rounded-[10.8px]
            border-2
            py-2.5
            text-sm
            font-medium
            transition-all
            duration-200
            cursor-pointer
            disabled:cursor-not-allowed
            disabled:opacity-70
            hover:-translate-y-0.5
            active:translate-y-0
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[var(--theme-color)]
        "
          style={{
            backgroundColor: "#09090B",
            borderColor: themeColor,
            color: "#f4f4f5",
            boxShadow: `2.7px 2.7px 0 ${themeColor}`,
            opacity: isSending || isSent ? 0.7 : 1,
          }}
        >
          {isSending ? "Sending..." : "Send Message"}
          <FiSend size={14} />
        </button>
      </form>
    </div>
  );
}

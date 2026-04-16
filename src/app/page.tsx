"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Draggable from "react-draggable";
import { Howl } from "howler";

const channels = [
  {
    title: "Nick-at-Nite Ad Break",
    videoId: "dQw4w9WgXcQ",
    label: "Commercial Chaos",
  },
  {
    title: "90s Cartoon Energy",
    videoId: "jil0WCh_UoQ",
    label: "Cartoon Time",
  },
  {
    title: "Saturday Morning Vibes",
    videoId: "hYVHqoM0m0c",
    label: "Weekend Mode",
  },
];

const starterMessages = [
  {
    name: "Justin",
    message: "This place rules. Bring back weird internet immediately.",
  },
  {
    name: "JayBot",
    message: "Guestbook online. CRT humming. Vibes immaculate.",
  },
];

const desktopIcons = [
  { key: "tv", label: "Internet Explorer", emoji: "🌐" },
  { key: "guestbook", label: "My Computer", emoji: "💾" },
  { key: "about", label: "Recycle Bin", emoji: "🗑️" },
] as const;

type WindowKey = "tv" | "guestbook" | "about";

type WindowState = Record<WindowKey, boolean>;

export default function Home() {
  const [openWindows, setOpenWindows] = useState<WindowState>({
    tv: true,
    guestbook: true,
    about: true,
  });
  const [channelIndex, setChannelIndex] = useState(0);
  const [isStatic, setIsStatic] = useState(false);
  const [messages, setMessages] = useState(starterMessages);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [counter, setCounter] = useState(90421);
  const soundRef = useRef<Howl | null>(null);

  useEffect(() => {
    setCounter((count) => count + 1);
    soundRef.current = new Howl({
      src: ["https://actions.google.com/sounds/v1/alarms/click.ogg"],
      volume: 0.2,
    });

    let cleanup: (() => void) | undefined;
    import("cursor-effects").then((module) => {
      const FairyDust = (module as unknown as { fairyDustCursor: new (options: { colors: string[] }) => { destroy: () => void } }).fairyDustCursor;
      const effect = new FairyDust({
        colors: ["#ff71ce", "#01cdfe", "#f9f871", "#05ffa1"],
      });
      cleanup = () => effect.destroy();
    });

    return () => {
      soundRef.current?.unload();
      cleanup?.();
    };
  }, []);

  const activeChannel = channels[channelIndex];
  const counterDigits = useMemo(() => String(counter).padStart(6, "0").split(""), [counter]);

  const changeChannel = (direction: 1 | -1) => {
    setIsStatic(true);
    soundRef.current?.play();
    setTimeout(() => {
      setChannelIndex((current) => (current + direction + channels.length) % channels.length);
      setIsStatic(false);
    }, 500);
  };

  const submitGuestbook = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setMessages((current) => [{ name: name.trim(), message: message.trim() }, ...current]);
    setName("");
    setMessage("");
  };

  const toggleWindow = (key: WindowKey, value = true) => {
    setOpenWindows((current) => ({ ...current, [key]: value }));
  };

  return (
    <main className="desktop-shell">
      <div className="crt-frame">
        <div className="crt-screen">
          <div className="desktop-bg" />
          <header className="masthead">
            <div>
              <p className="kicker">welcome to</p>
              <h1>The Dial-Up Depot</h1>
              <p className="subcopy">
                A retro-modern 90s portal with channel surfing, desktop toys, a guestbook,
                and enough pixel chaos to make your modem sweat.
              </p>
            </div>
            <div className="counter-box window">
              <div className="title-bar">
                <div className="title-bar-text">Visitor Counter</div>
              </div>
              <div className="window-body counter-body">
                <div className="digit-row" aria-label="visitor counter">
                  {counterDigits.map((digit, index) => (
                    <span key={`${digit}-${index}`} className="digit-tile">
                      {digit}
                    </span>
                  ))}
                </div>
                <p>you are visitor #{counter.toLocaleString()}</p>
              </div>
            </div>
          </header>

          <section className="icon-dock" aria-label="desktop icons">
            {desktopIcons.map((icon) => (
              <button
                key={icon.key}
                type="button"
                className="desktop-icon"
                onClick={() => toggleWindow(icon.key)}
              >
                <span className="icon-emoji">{icon.emoji}</span>
                <span>{icon.label}</span>
              </button>
            ))}
          </section>

          {openWindows.tv && (
            <Draggable handle=".title-bar" bounds="parent">
              <section className="window window-tv tv-window">
                <div className="title-bar">
                  <div className="title-bar-text">90s TV Simulator.exe</div>
                  <div className="title-bar-controls">
                    <button aria-label="Minimize" type="button" />
                    <button aria-label="Close" type="button" onClick={() => toggleWindow("tv", false)} />
                  </div>
                </div>
                <div className="window-body">
                  <div className="tv-shell">
                    <div className="tv-label-row">
                      <strong>Now Playing:</strong>
                      <span>{activeChannel.title}</span>
                    </div>
                    <div className="tv-screen-wrap">
                      <iframe
                        title={activeChannel.title}
                        src={`https://www.youtube.com/embed/${activeChannel.videoId}?rel=0`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                      {isStatic && <div className="tv-static">STATIC...</div>}
                    </div>
                    <div className="tv-controls">
                      <button type="button" onClick={() => changeChannel(-1)}>
                        CH -
                      </button>
                      <span>{activeChannel.label}</span>
                      <button type="button" onClick={() => changeChannel(1)}>
                        CH +
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </Draggable>
          )}

          {openWindows.guestbook && (
            <Draggable handle=".title-bar" bounds="parent">
              <section className="window guestbook-window">
                <div className="title-bar">
                  <div className="title-bar-text">Guestbook.txt</div>
                  <div className="title-bar-controls">
                    <button aria-label="Minimize" type="button" />
                    <button aria-label="Close" type="button" onClick={() => toggleWindow("guestbook", false)} />
                  </div>
                </div>
                <div className="window-body">
                  <form onSubmit={submitGuestbook} className="guestbook-form">
                    <fieldset>
                      <legend>Sign the guestbook</legend>
                      <label>
                        Name
                        <input value={name} onChange={(e) => setName(e.target.value)} />
                      </label>
                      <label>
                        Message
                        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} />
                      </label>
                      <button type="submit">Post Message</button>
                    </fieldset>
                  </form>
                  <div className="guestbook-messages sunken-panel">
                    {messages.map((entry, index) => (
                      <article key={`${entry.name}-${index}`} className="guestbook-entry">
                        <strong>{entry.name}</strong>
                        <p>{entry.message}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            </Draggable>
          )}

          {openWindows.about && (
            <Draggable handle=".title-bar" bounds="parent">
              <section className="window about-window">
                <div className="title-bar">
                  <div className="title-bar-text">Readme.nfo</div>
                  <div className="title-bar-controls">
                    <button aria-label="Minimize" type="button" />
                    <button aria-label="Close" type="button" onClick={() => toggleWindow("about", false)} />
                  </div>
                </div>
                <div className="window-body">
                  <h2>V1 Features</h2>
                  <ul>
                    <li>Draggable Windows 98 desktop metaphor</li>
                    <li>CRT scanlines, flicker, chromatic aberration, curved monitor shell</li>
                    <li>Channel-surfing 90s TV with static burst transition</li>
                    <li>Guestbook widget ready for future persistence</li>
                    <li>Visitor counter ready for server-side upgrades</li>
                    <li>Expandable monetization lanes: affiliate banners, sponsor tiles, nostalgia merch</li>
                  </ul>
                  <p className="expansion-note">
                    Next phase could add saved guestbook messages, affiliate ad slots, a nostalgia quiz,
                    and themed content channels.
                  </p>
                </div>
              </section>
            </Draggable>
          )}
        </div>
      </div>
    </main>
  );
}

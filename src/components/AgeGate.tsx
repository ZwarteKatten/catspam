import { Logo } from "./Brand";

interface AgeGateProps {
  onEnter: () => void;
  onLeave: () => void;
}

export function AgeGate({ onEnter, onLeave }: AgeGateProps) {
  return (
    <div className="agegate">
      <div className="agegate-glow" aria-hidden="true" />
      <div className="agegate-card">
        <div className="agegate-head">
          <Logo />
          <span className="agegate-18">18+</span>
        </div>
        <h1>This page is for adults.</h1>
        <p>
          OnlyYours is a fictional creator fan club and a browser game. It contains mature themes
          and suggestive content — no explicit imagery. Every creator is fictional, every image is
          AI-generated, and no real money changes hands.
        </p>
        <p className="agegate-fine">
          By entering you confirm you are at least 18 years old and understand that this is an
          unofficial parody, not affiliated with OnlyFans.
        </p>
        <button className="btn btn-primary btn-block" onClick={onEnter}>
          I'm 18 or older — enter
        </button>
        <button className="btn btn-ghost btn-block" onClick={onLeave}>
          Leave
        </button>
        <span className="agegate-foot">Fictional. Parody. No real payments.</span>
      </div>
    </div>
  );
}

export function AgeDenied() {
  return (
    <div className="agegate">
      <div className="agegate-card agegate-denied">
        <Logo />
        <h1>Come back when you're 18.</h1>
        <p>This page is for adults only. No hard feelings.</p>
        <a className="btn btn-soft" href="https://www.google.com">
          Leave the site
        </a>
      </div>
    </div>
  );
}

import { InfoIcon } from "./Icons";
import { Modal, ModalClose } from "./Modal";

interface HelpModalProps {
  onClose: () => void;
}

export function HelpModal({ onClose }: HelpModalProps) {
  return (
    <Modal onClose={onClose} label="How OnlyYours works" size="md">
      <div className="help-modal">
        <header className="help-head">
          <div>
            <span className="eyebrow">How it works</span>
            <h2>Run the page</h2>
          </div>
          <ModalClose onClose={onClose} />
        </header>
        <p className="help-lede">
          You have taken over Ava Voss's page: 248K fans, an eight-set library (four more to
          unlock) and a very good problem. Post sets, price them, and reinvest the money.
        </p>
        <ol className="help-steps">
          <li>
            <strong>Post a set.</strong> Pick one of your shoots, write a caption that matches its
            mood, and choose a price. Free posts grow fans; paid posts pay the bills.
          </li>
          <li>
            <strong>Collect the daily payout.</strong> Subscriptions pay monthly, but the game
            settles them daily. Use all your uploads, then collect from Today or Wallet.
          </li>
          <li>
            <strong>Reinvest in Studio.</strong> Lights, cameras, editors, merch and marketing all
            compound. New shoots unlock new sets.
          </li>
          <li>
            <strong>Watch the freshness.</strong> Reusing a set in the same day goes stale. Sets
            refresh when you collect the daily payout.
          </li>
        </ol>
        <div className="help-note">
          <InfoIcon size={18} />
          <p>
            OnlyYours keeps 20% of everything, like the platform it parodies. Every creator is
            fictional, every image is AI-generated, and no real payment or subscription exists.
            18+ only.
          </p>
        </div>
        <button className="btn btn-primary btn-block" onClick={onClose}>
          Got it
        </button>
      </div>
    </Modal>
  );
}

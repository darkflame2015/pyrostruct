import styles from './terms-modal.module.css';

export function TermsModal() {
  return (
    <>
      <button type="button" className={styles.trigger} aria-haspopup="dialog" aria-controls="terms">
        Terms &amp; Conditions
      </button>
      <dialog id="terms" className={styles.dialog} aria-labelledby="terms-title">
        <form method="dialog">
          <button type="submit" aria-label="Close" className={styles.close}>×</button>
          <h2 id="terms-title">Terms &amp; Conditions</h2>
          <p>
            <strong>1. Acceptance of Terms</strong><br/>
            By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
          </p>
          <p>
            <strong>2. Provision of Services</strong><br/>
            PyroStruct provides bespoke web development and enterprise architecture. We reserve the right to modify or discontinue services at any time.
          </p>
          <p>
            <strong>3. Intellectual Property</strong><br/>
            All original content, designs, and code created during the commissioning of a project remain the intellectual property of PyroStruct until full payment is received and explicit transfer of rights is completed.
          </p>
          <p>
            <strong>4. Limitation of Liability</strong><br/>
            PyroStruct shall not be liable for any indirect, incidental, special, consequential or punitive damages, or any loss of profits or revenues.
          </p>
          <button type="submit" className="btn btn-primary">
            I Understand
          </button>
        </form>
      </dialog>
    </>
  );
}

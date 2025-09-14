export type ContactPayload = {
  source: string;
  name: string;
  email: string;
  company?: string;
  message?: string;
};

export type ProposalPayload = {
  source: string;
  type: "request-proposal";
  name: string;
  email: string;
  company?: string;
  budget?: string;
  product?: string;
  goals?: string;
};

export interface CRMAdapter {
  sendContact(payload: ContactPayload): Promise<void>;
  sendProposal(payload: ProposalPayload): Promise<void>;
}

export class WebhookCRM implements CRMAdapter {
  constructor(private contactUrl?: string, private proposalUrl?: string) {}

  async sendContact(payload: ContactPayload) {
    if (!this.contactUrl) {
      console.log("[CRM] contact (noop)", payload);
      return;
    }
    await fetch(this.contactUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch((e) => console.error("[CRM] contact webhook failed", e));
  }

  async sendProposal(payload: ProposalPayload) {
    if (!this.proposalUrl) {
      console.log("[CRM] proposal (noop)", payload);
      return;
    }
    await fetch(this.proposalUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch((e) => console.error("[CRM] proposal webhook failed", e));
  }
}

export function getDefaultCRM(): CRMAdapter {
  return new WebhookCRM(process.env.SPECTRUMV_CONTACT_WEBHOOK_URL, process.env.SPECTRUMV_PROPOSAL_WEBHOOK_URL);
}

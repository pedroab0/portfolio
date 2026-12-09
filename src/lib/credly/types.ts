/** Normalized Credly badge ready for display in the portfolio UI. */
export interface CredlyBadge {
  id: string;
  name: string;
  issuer: string;
  issuedAt: string;
  imageUrl: string;
  publicUrl: string;
  description: string;
  skills: string[];
}

/** Partial shape of an item returned by Credly's public `badges.json` endpoint. */
export interface RawCredlyBadge {
  id?: string;
  state?: string;
  issued_at_date?: string;
  issuer?: {
    entities?: Array<{ entity?: { name?: string } }>;
  };
  badge_template?: {
    name?: string;
    description?: string;
    image_url?: string;
    issuer?: {
      entities?: Array<{ entity?: { name?: string } }>;
    };
    skills?: Array<{ name?: string }>;
  };
}

/** Result wrapper distinguishing live Credly API data from the static fallback snapshot. */
export interface CredlyBadgesResult {
  badges: CredlyBadge[];
  source: 'live' | 'fallback';
}

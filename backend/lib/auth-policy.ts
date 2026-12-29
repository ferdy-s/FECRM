export type SessionClaims = {
  userId: string;
  role: string;
  tokenVersion: number;
};

export type SessionAccount = {
  id: string;
  role: string;
  isActive: boolean;
  deletedAt: Date | null;
  auth: { tokenVersion: number } | null;
};

export function isSessionCurrent(
  claims: SessionClaims,
  account: SessionAccount | null,
) {
  return Boolean(
    account &&
      account.id === claims.userId &&
      account.isActive &&
      account.deletedAt === null &&
      account.auth &&
      account.role === claims.role &&
      account.auth.tokenVersion === claims.tokenVersion,
  );
}

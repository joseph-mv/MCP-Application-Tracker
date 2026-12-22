let token: string | null = null;

export const session = {
  get: () => token,
  clear: () => {
    token = null;
  },
  /** Extract `session=<jwt>` from a response's Set-Cookie headers. */
  captureFrom(res: Response): boolean {
    for (const c of res.headers.getSetCookie()) {
      const m = /^session=([^;]*)/.exec(c);
      if (m) {
        token = m[1] || null;
        return token !== null;
      }
    }
    return false;
  },
};

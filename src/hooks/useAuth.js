import { useEffect, useState } from "react";
import { loadAuth } from "../lib/firebase";

// Remembers on this device that the admin signed in, so Firebase Auth only loads for
// visitors who need it: the admin coming back, or someone opening the login.
const ADMIN_FLAG = "ap-admin-signed-in";
const flag = {
  get: () => {
    try { return localStorage.getItem(ADMIN_FLAG) === "1"; } catch { return false; }
  },
  set: (on) => {
    try { on ? localStorage.setItem(ADMIN_FLAG, "1") : localStorage.removeItem(ADMIN_FLAG); } catch { /* storage blocked */ }
  },
};

// Shared admin state — Footer (login) and Reviews (delete button) both read this.
export function useAuth() {
  const [user, setUser] = useState(null);
  const [watching, setWatching] = useState(flag.get);

  useEffect(() => {
    if (!watching) return;
    let unsubscribe = () => {};
    let cancelled = false;
    loadAuth().then(({ auth, onAuthStateChanged }) => {
      if (cancelled) return;
      unsubscribe = onAuthStateChanged(auth, (u) => {
        setUser(u);
        flag.set(!!u);
      });
    });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [watching]);

  const login = async (email, password) => {
    const { auth, signInWithEmailAndPassword } = await loadAuth();
    const result = await signInWithEmailAndPassword(auth, email, password);
    flag.set(true);
    setWatching(true);
    return result;
  };
  const resetPassword = async (email) => {
    const { auth, sendPasswordResetEmail } = await loadAuth();
    return sendPasswordResetEmail(auth, email);
  };
  const logout = async () => {
    const { auth, signOut } = await loadAuth();
    await signOut(auth);
    flag.set(false);
  };

  return { user, isAdmin: !!user, login, resetPassword, logout };
}

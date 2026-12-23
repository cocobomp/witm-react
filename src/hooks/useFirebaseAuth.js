import { useState } from 'react';
import {
  GoogleAuthProvider,
  signInWithPopup,
  reauthenticateWithPopup,
} from 'firebase/auth';
import { doc, deleteDoc } from 'firebase/firestore';
import { USERS_COLLECTION } from '../constants/collections';
import { auth, db } from '../firebase';
import { authErrorKey } from '../utils/authErrors';

export default function useFirebaseAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  /** A `deleteAccount.*` translation key, or null. */
  const [error, setError] = useState(null);

  const signInWithGoogle = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      setUser(result.user);
      return result.user;
    } catch (err) {
      setError(authErrorKey(err));
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Deletes the profile, then the account. The profile goes first: its rule
   * needs the signed-in owner, and its deletion is what makes the server
   * erase the private data, the statistics and the lists.
   */
  const deleteAccount = async () => {
    setLoading(true);
    setError(null);
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error('No user is currently signed in.');
      }

      await reauthenticateWithPopup(currentUser, new GoogleAuthProvider());
      await deleteDoc(doc(db, USERS_COLLECTION, currentUser.uid));
      await currentUser.delete();
      setUser(null);
      return true;
    } catch (err) {
      setError(authErrorKey(err));
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    error,
    signInWithGoogle,
    deleteAccount,
  };
}

import { useCallback } from "react";

const useRemoveHash = () => {
 const removeHash = useCallback(() => {
  if (window.location.hash) {
   const cleanUrl = window.location.pathname + window.location.search;
   // Replace state without triggering scroll or reload
   history.replaceState(null, "", cleanUrl);
  }
 }, []);

 return removeHash;
};

export default useRemoveHash;

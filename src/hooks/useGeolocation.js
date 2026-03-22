import { useEffect, useState } from "react";

export const useGeolocation = () => {
  const [state, setState] = useState({
    loading: true,
    error: "",
    coords: null
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({ loading: false, error: "Geolocation not supported", coords: null });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          loading: false,
          error: "",
          coords: { lat: position.coords.latitude, lng: position.coords.longitude }
        });
      },
      () => {
        setState({ loading: false, error: "Permission denied", coords: null });
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  }, []);

  return state;
};

"use client";

import type { Coordinates } from "@/types/islamic";
import { useCallback, useState } from "react";

export function useGeolocation() {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestLocation = useCallback(() => {
    if (!("geolocation" in navigator)) {
      setError("متصفحك لا يدعم تحديد الموقع الجغرافي.");
      return;
    }

    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setCoordinates({ latitude: coords.latitude, longitude: coords.longitude });
        setLoading(false);
      },
      (locationError) => {
        const message =
          locationError.code === locationError.PERMISSION_DENIED
            ? "لم يتم السماح بالوصول إلى موقعك. يمكنك تفعيل الإذن من إعدادات المتصفح."
            : "تعذر تحديد موقعك بدقة. حاول مرة أخرى في مكان مفتوح.";
        setError(message);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 300000 },
    );
  }, []);

  return { coordinates, loading, error, requestLocation };
}

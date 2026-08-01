"use client";

import { useGeolocation } from "@/hooks/useGeolocation";
import { getQiblaDirection } from "@/lib/api";
import { Compass, LocateFixed, MapPin, Navigation, RefreshCw, Smartphone } from "lucide-react";
import { CSSProperties, useEffect, useState } from "react";

type CompassOrientationEvent = DeviceOrientationEvent & { webkitCompassHeading?: number };
type PermissionAwareOrientation = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<"granted" | "denied"> };

export default function QiblaPage() {
  const { coordinates, loading: locationLoading, error: locationError, requestLocation } = useGeolocation();
  const [direction, setDirection] = useState<number | null>(null);
  const [heading, setHeading] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [compassEnabled, setCompassEnabled] = useState(false);

  useEffect(() => {
    if (!coordinates) return;
    const controller = new AbortController();
    getQiblaDirection(coordinates.latitude, coordinates.longitude, controller.signal)
      .then((value) => { setDirection(value); setError(null); })
      .catch((requestError: Error) => setError(requestError.message));
    return () => controller.abort();
  }, [coordinates]);

  useEffect(() => {
    if (!compassEnabled) return;
    const handleOrientation = (event: DeviceOrientationEvent) => {
      const compassEvent = event as CompassOrientationEvent;
      const nextHeading = compassEvent.webkitCompassHeading ?? (event.alpha == null ? null : 360 - event.alpha);
      if (nextHeading != null) setHeading(nextHeading);
    };
    window.addEventListener("deviceorientationabsolute", handleOrientation, true);
    window.addEventListener("deviceorientation", handleOrientation, true);
    return () => {
      window.removeEventListener("deviceorientationabsolute", handleOrientation, true);
      window.removeEventListener("deviceorientation", handleOrientation, true);
    };
  }, [compassEnabled]);

  async function enableCompass() {
    try {
      const Orientation = DeviceOrientationEvent as PermissionAwareOrientation;
      if (typeof Orientation.requestPermission === "function") {
        const permission = await Orientation.requestPermission();
        if (permission !== "granted") {
          setError("لم يتم السماح باستخدام مستشعر البوصلة.");
          return;
        }
      }
      setCompassEnabled(true);
    } catch {
      setError("تعذر تشغيل مستشعر البوصلة على هذا الجهاز.");
    }
  }

  const rotation = direction == null ? 0 : direction - (heading ?? 0);
  const loading = Boolean(coordinates && direction == null && !error);
  const dialStyle = { "--qibla-rotation": `${rotation}deg` } as CSSProperties;

  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow"><Compass size={17} /> وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَهُ</span>
          <h1>اتجاه القبلة</h1>
          <p>حدّد موقعك ثم ضع هاتفك بشكل مستوٍ؛ سيشير السهم إلى اتجاه الكعبة المشرفة.</p>
        </div>
      </section>

      <section className="qibla-section">
        <div className="container qibla-layout">
          <div className="qibla-card">
            <div className="compass-dial" style={dialStyle}>
              <span className="compass-dial__mark compass-dial__mark--north">ش</span>
              <span className="compass-dial__mark compass-dial__mark--east">ق</span>
              <span className="compass-dial__mark compass-dial__mark--south">ج</span>
              <span className="compass-dial__mark compass-dial__mark--west">غ</span>
              <div className="compass-dial__ticks" />
              <div className="qibla-needle"><Navigation size={55} fill="currentColor" /><span>الكعبة</span></div>
              <span className="compass-dial__center" />
            </div>
            <div className="qibla-reading">
              {loading ? <strong>جارٍ الحساب...</strong> : direction == null ? <strong>بانتظار موقعك</strong> : <><strong>{direction.toFixed(1).replace(".", "٫")}°</strong><span>من الشمال باتجاه عقارب الساعة</span></>}
            </div>
          </div>

          <aside className="location-panel">
            <span className="location-panel__icon"><MapPin size={28} /></span>
            <h2>موقعك الحالي</h2>
            <p>نستخدم الإحداثيات داخل متصفحك فقط لحساب الاتجاه، ولا يتم حفظها.</p>
            {coordinates ? <div className="coordinates"><span>خط العرض <strong>{coordinates.latitude.toFixed(4)}</strong></span><span>خط الطول <strong>{coordinates.longitude.toFixed(4)}</strong></span></div> : null}
            <button className="button location-button" type="button" onClick={requestLocation} disabled={locationLoading}>
              {locationLoading ? <RefreshCw className="spin" size={19} /> : <LocateFixed size={19} />} {coordinates ? "تحديث الموقع" : "السماح بتحديد موقعي"}
            </button>
            <button className="sensor-button" type="button" onClick={enableCompass} disabled={compassEnabled}>
              <Smartphone size={18} /> {compassEnabled ? heading == null ? "حرّك الجهاز لمعايرة البوصلة" : "البوصلة مفعّلة" : "تفعيل مستشعر الهاتف"}
            </button>
            {locationError || error ? <div className="inline-error">{locationError || error}</div> : null}
            <div className="qibla-tip"><Compass size={20} /><span>ابتعد عن المعادن والأجهزة الكهربائية، وحرّك الهاتف على شكل الرقم ٨ لمعايرة البوصلة.</span></div>
          </aside>
        </div>
      </section>
    </main>
  );
}
